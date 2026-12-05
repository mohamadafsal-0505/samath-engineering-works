import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import {
  INITIAL_CATEGORIES,
  INITIAL_SERVICES,
  INITIAL_BANNERS,
} from '../data/mockData';
import { PHOTO_CATALOG_PRODUCTS } from '../data/photoCatalog';

const StoreContext = createContext();

const reportQueryError = (result, resource) => {
  if (result.status === 'rejected') {
    console.error(`Supabase ${resource} query was rejected:`, result.reason);
  } else if (result.value.error) {
    console.error(`Supabase ${resource} query failed:`, result.value.error);
  }
};

const normalizeService = (service) => (
  ['srv-2', 'srv-3'].includes(service.id) ||
  ['mixer-grinder-repair', 'gas-stove-repair'].includes(service.slug)
    ? { ...service, image: '/catalog/repair-service.png' }
    : service
);

const normalizeBanner = (banner) => {
  const title = banner.title?.toLowerCase() || '';
  if (title.includes('precision scissor sharpening')) {
    return {
      ...banner,
      title: INITIAL_BANNERS[1].title,
      image: banner.image || banner.image_url || INITIAL_BANNERS[1].image,
    };
  }

  if (
    title.includes('wholesale') ||
    banner.primary_btn_link === '#wholesale' ||
    banner.id === INITIAL_BANNERS[2].id
  ) {
    return {
      ...banner,
      title: INITIAL_BANNERS[2].title,
      subtitle: INITIAL_BANNERS[2].subtitle,
      tagline: INITIAL_BANNERS[2].tagline,
      image: banner.image || banner.image_url || INITIAL_BANNERS[2].image,
      primary_btn_text: INITIAL_BANNERS[2].primary_btn_text,
      primary_btn_link: INITIAL_BANNERS[2].primary_btn_link,
      secondary_btn_text: INITIAL_BANNERS[2].secondary_btn_text,
      secondary_btn_link: INITIAL_BANNERS[2].secondary_btn_link,
    };
  }

  return banner;
};

const uploadMediaImage = async (file, folder, imageType) => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(`Configure Supabase before uploading ${imageType} images.`);
  }
  if (!file.type?.startsWith('image/')) {
    throw new Error('Please choose a valid image file.');
  }

  const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const uniqueId = typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const filePath = `${folder}/${uniqueId}-${safeFileName}`;
  const { data, error } = await supabase.storage
    .from('media')
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage.from('media').getPublicUrl(data.path);
  return { path: data.path, url: publicUrlData.publicUrl };
};

const uploadProductImage = (file) => uploadMediaImage(file, 'products', 'product');
const uploadBannerImage = (file) => uploadMediaImage(file, 'banners', 'showcase');

const removeUnlinkedImage = async (path) => {
  try {
    const { error } = await supabase.storage.from('media').remove([path]);
    if (error) console.error('Could not remove an unlinked image:', error);
  } catch (error) {
    console.error('Could not remove an unlinked image:', error);
  }
};

export const StoreProvider = ({ children }) => {
  // State for all domain entities
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [banners, setBanners] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [siteSettings, setSiteSettings] = useState({
    business_name: 'SAMATH ENGINEERING WORKS',
    tagline: 'Precision. Quality. Reliability.',
    positioning: 'Your Trusted Partner for Professional Tools & Repair Solutions.',
    whatsapp_number: '919047615098',
    display_phone: '9047615098',
    address: 'Kailashanadhar koil - South side, Ariyalur - 621 704',
  });

  // Filter & Search
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Modals & Navigation
  const [activeProductModal, setActiveProductModal] = useState(null);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState('overview');

  // Load Initial Data
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        // Fetch from Supabase
        const [catsRes, prodsRes, srvsRes, bansRes, enqRes] = await Promise.allSettled([
          supabase.from('categories').select('*').order('sort_order', { ascending: true }),
          supabase.from('products').select('*').order('created_at', { ascending: false }),
          supabase.from('services').select('*').order('sort_order', { ascending: true }),
          supabase.from('banners').select('*').order('sort_order', { ascending: true }),
          supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
        ]);
        reportQueryError(catsRes, 'categories');
        reportQueryError(prodsRes, 'products');
        reportQueryError(srvsRes, 'services');
        reportQueryError(bansRes, 'banners');
        reportQueryError(enqRes, 'enquiries');

        const categoryRows = catsRes.status === 'fulfilled' ? catsRes.value.data || [] : [];
        const categoryNames = new Map(categoryRows.map((category) => [category.id, category.name]));

        if (catsRes.status === 'fulfilled' && catsRes.value.data?.length > 0) {
          setCategories(catsRes.value.data.map((category) => ({
            ...category,
            image: category.image || category.image_url,
          })));
        } else {
          initLocalCategories();
        }

        if (prodsRes.status === 'fulfilled' && prodsRes.value.data?.length > 0) {
          setProducts(prodsRes.value.data.map((product) => ({
            ...product,
            image: product.image || product.image_url,
            category_name: categoryNames.get(product.category_id) || product.category_name,
          })));
        } else {
          initLocalProducts();
        }

        if (srvsRes.status === 'fulfilled' && !srvsRes.value.error) {
          setServices((srvsRes.value.data || []).map((service) => normalizeService({
            ...service,
            image: service.image || service.image_url,
          })));
        } else {
          initLocalServices();
        }

        if (bansRes.status === 'fulfilled' && bansRes.value.data?.length > 0) {
          setBanners(bansRes.value.data.map(normalizeBanner));
        } else {
          initLocalBanners();
        }

        if (enqRes.status === 'fulfilled' && enqRes.value.data) {
          setEnquiries(enqRes.value.data);
        }
      } catch (err) {
        console.warn('Error loading from Supabase, fallback to local storage:', err);
        loadFromLocalStorage();
      }
    } else {
      loadFromLocalStorage();
    }
  };

  const loadFromLocalStorage = () => {
    initLocalCategories();
    initLocalProducts();
    initLocalServices();
    initLocalBanners();
    initLocalEnquiries();
  };

  const initLocalCategories = () => {
    const saved = localStorage.getItem('samath_categories');
    const savedCategories = saved ? JSON.parse(saved) : null;
    if (Array.isArray(savedCategories) && savedCategories.length > 0) {
      setCategories(savedCategories);
    } else {
      setCategories(INITIAL_CATEGORIES);
      localStorage.setItem('samath_categories', JSON.stringify(INITIAL_CATEGORIES));
    }
  };

  const initLocalProducts = () => {
    const saved = localStorage.getItem('samath_products');
    const savedProducts = saved ? JSON.parse(saved) : null;
    if (Array.isArray(savedProducts) && savedProducts.length > 0) {
      setProducts(savedProducts);
    } else {
      setProducts(PHOTO_CATALOG_PRODUCTS);
      localStorage.setItem('samath_products', JSON.stringify(PHOTO_CATALOG_PRODUCTS));
    }
  };

  const initLocalServices = () => {
    const saved = localStorage.getItem('samath_services');
    if (saved) {
      const savedServices = JSON.parse(saved).map(normalizeService);
      setServices(savedServices);
      localStorage.setItem('samath_services', JSON.stringify(savedServices));
    } else {
      setServices(INITIAL_SERVICES);
      localStorage.setItem('samath_services', JSON.stringify(INITIAL_SERVICES));
    }
  };

  const initLocalBanners = () => {
    const saved = localStorage.getItem('samath_banners');
    if (saved) {
      const savedBanners = JSON.parse(saved).map(normalizeBanner);
      setBanners(savedBanners);
      localStorage.setItem('samath_banners', JSON.stringify(savedBanners));
    } else {
      setBanners(INITIAL_BANNERS);
      localStorage.setItem('samath_banners', JSON.stringify(INITIAL_BANNERS));
    }
  };

  const initLocalEnquiries = () => {
    const savedEnq = localStorage.getItem('samath_enquiries');
    if (savedEnq) setEnquiries(JSON.parse(savedEnq));

  };

  // Product Actions
  const addProduct = async (productData) => {
    const { imageFile, ...productFields } = productData;
    if (imageFile && (!isSupabaseConfigured || !supabase)) {
      throw new Error('Configure Supabase before uploading product images.');
    }

    const slugBase = (productData.slug || productData.name || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const generatedSlug = products.some((product) => product.slug === slugBase)
      ? `${slugBase || 'product'}-${Date.now()}`
      : slugBase || `product-${Date.now()}`;
    const newProduct = {
      id: `prod-${Date.now()}`,
      created_at: new Date().toISOString(),
      is_active: true,
      price_text: 'Price on Enquiry',
      ...productFields,
      image: productFields.image || productFields.image_url || '',
      slug: productData.slug || generatedSlug,
    };

    if (isSupabaseConfigured && supabase) {
      let uploadedImagePath;
      try {
        const { category_name, image, image_url, ...databaseProduct } = newProduct;
        if (imageFile) {
          const uploadedImage = await uploadProductImage(imageFile);
          uploadedImagePath = uploadedImage.path;
          databaseProduct.image_url = uploadedImage.url;
        } else {
          databaseProduct.image_url = image || image_url || null;
        }
        delete databaseProduct.id;
        const { data, error } = await supabase.from('products').insert([databaseProduct]).select().single();
        if (error) throw error;
        const savedProduct = {
          ...data,
          image: data.image || data.image_url,
          category_name,
        };
        setProducts((prev) => [savedProduct, ...prev]);
        return savedProduct;
      } catch (err) {
        if (uploadedImagePath) await removeUnlinkedImage(uploadedImagePath);
        console.error('Supabase product add failed:', err);
        throw err;
      }
    }

    // Local fallback
    setProducts((prev) => {
      const updated = [newProduct, ...prev];
      localStorage.setItem('samath_products', JSON.stringify(updated));
      return updated;
    });
    return newProduct;
  };

  const updateProduct = async (id, productData) => {
    const { imageFile, ...productFields } = productData;
    if (imageFile && (!isSupabaseConfigured || !supabase)) {
      throw new Error('Configure Supabase before uploading product images.');
    }

    if (isSupabaseConfigured && supabase) {
      let uploadedImagePath;
      try {
        const { category_name, image, ...databaseProduct } = productFields;
        if (imageFile) {
          const uploadedImage = await uploadProductImage(imageFile);
          uploadedImagePath = uploadedImage.path;
          databaseProduct.image_url = uploadedImage.url;
        } else if (image !== undefined) {
          databaseProduct.image_url = image || null;
        }
        const { data, error } = await supabase
          .from('products')
          .update(databaseProduct)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        const savedProduct = {
          ...data,
          image: data.image || data.image_url,
          category_name: category_name || products.find((p) => p.id === id)?.category_name,
        };
        setProducts((prev) => prev.map((p) => (p.id === id ? savedProduct : p)));
        return savedProduct;
      } catch (err) {
        if (uploadedImagePath) await removeUnlinkedImage(uploadedImagePath);
        console.error('Supabase product update failed:', err);
        throw err;
      }
    }

    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...productFields, updated_at: new Date().toISOString() } : p));
      localStorage.setItem('samath_products', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteProduct = async (id) => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('products').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase product delete failed:', err);
      }
    }

    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem('samath_products', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleProductActive = async (id) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const newState = !target.is_active;
    await updateProduct(id, { is_active: newState });
  };

  // Category Actions
  const addCategory = async (catData) => {
    const newCategory = {
      id: `cat-${Date.now()}`,
      is_active: true,
      sort_order: categories.length + 1,
      created_at: new Date().toISOString(),
      ...catData,
    };

    if (isSupabaseConfigured && supabase) {
      try {
        const { id, image, ...databaseCategory } = newCategory;
        databaseCategory.image_url = image;
        const { data, error } = await supabase.from('categories').insert([databaseCategory]).select().single();
        if (error) throw error;
        const savedCategory = { ...data, image: data.image || data.image_url };
        setCategories((prev) => [...prev, savedCategory]);
        return savedCategory;
      } catch (err) {
        console.error('Supabase category add error:', err);
        throw err;
      }
    }

    setCategories((prev) => {
      const updated = [...prev, newCategory];
      localStorage.setItem('samath_categories', JSON.stringify(updated));
      return updated;
    });
    return newCategory;
  };

  const updateCategory = async (id, catData) => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { image, ...databaseCategory } = catData;
        databaseCategory.image_url = image;
        const { data, error } = await supabase
          .from('categories')
          .update(databaseCategory)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        const savedCategory = { ...data, image: data.image || data.image_url };
        setCategories((prev) => prev.map((c) => (c.id === id ? savedCategory : c)));
        setProducts((prev) => {
          const updated = prev.map((product) => (
            product.category_id === id ? { ...product, category_name: savedCategory.name } : product
          ));
          localStorage.setItem('samath_products', JSON.stringify(updated));
          return updated;
        });
        return savedCategory;
      } catch (err) {
        console.error('Supabase category update error:', err);
        throw err;
      }
    }

    setCategories((prev) => {
      const updated = prev.map((c) => (c.id === id ? { ...c, ...catData } : c));
      localStorage.setItem('samath_categories', JSON.stringify(updated));
      return updated;
    });
    setProducts((prev) => {
      const updated = prev.map((product) => (
        product.category_id === id ? { ...product, category_name: catData.name } : product
      ));
      localStorage.setItem('samath_products', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteCategory = async (id) => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('categories').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase category delete error:', err);
      }
    }

    setCategories((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      localStorage.setItem('samath_categories', JSON.stringify(updated));
      return updated;
    });
  };

  // Service Actions
  const addService = async (serviceData) => {
    const slug = serviceData.slug || serviceData.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const newService = {
      id: `srv-${Date.now()}`,
      is_active: true,
      sort_order: services.length + 1,
      ...serviceData,
      slug,
    };

    if (isSupabaseConfigured && supabase) {
      const { id, image, ...databaseService } = newService;
      databaseService.image_url = image || null;
      const { data, error } = await supabase
        .from('services')
        .insert([databaseService])
        .select()
        .single();
      if (error) {
        console.error('Supabase service add failed:', error);
        throw error;
      }

      const savedService = normalizeService({ ...data, image: data.image || data.image_url });
      setServices((prev) => [...prev, savedService]);
      return savedService;
    }

    setServices((prev) => {
      const updated = [...prev, newService];
      localStorage.setItem('samath_services', JSON.stringify(updated));
      return updated;
    });
    return newService;
  };

  const updateService = async (id, serviceData) => {
    if (isSupabaseConfigured && supabase) {
      const { image, ...databaseService } = serviceData;
      databaseService.image_url = image || null;
      const { data, error } = await supabase
        .from('services')
        .update(databaseService)
        .eq('id', id)
        .select()
        .single();
      if (error) {
        console.error('Supabase service update failed:', error);
        throw error;
      }

      const savedService = normalizeService({ ...data, image: data.image || data.image_url });
      setServices((prev) => prev.map((service) => (service.id === id ? savedService : service)));
      return savedService;
    }

    setServices((prev) => {
      const updated = prev.map((s) => (s.id === id ? { ...s, ...serviceData } : s));
      localStorage.setItem('samath_services', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteService = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('services').delete().eq('id', id).select('id').single();
      if (error) {
        console.error('Supabase service delete failed:', error);
        throw error;
      }
    }

    setServices((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      localStorage.setItem('samath_services', JSON.stringify(updated));
      return updated;
    });
  };

  // Hero showcase banners
  const updateBannerImage = async (id, file) => {
    const banner = banners.find((item) => item.id === id);
    if (!banner) throw new Error('The selected showcase banner could not be found.');

    const uploadedImage = await uploadBannerImage(file);
    try {
      let savedBanners;
      const isDatabaseId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

      if (isDatabaseId) {
        const { data, error } = await supabase
          .from('banners')
          .update({ image_url: uploadedImage.url })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        savedBanners = banners.map((item) => (
          item.id === id ? normalizeBanner({ ...data, image: data.image_url }) : item
        ));
      } else {
        const bannerRows = banners.map((item) => {
          const { id: bannerId, image, ...row } = item;
          return {
            ...row,
            image_url: bannerId === id ? uploadedImage.url : item.image_url || image,
          };
        });
        const { data, error } = await supabase.from('banners').insert(bannerRows).select();
        if (error) throw error;
        savedBanners = data.map((item) => normalizeBanner({ ...item, image: item.image_url }));
      }

      setBanners(savedBanners);
      return savedBanners.find((item) => item.image === uploadedImage.url);
    } catch (error) {
      await removeUnlinkedImage(uploadedImage.path);
      console.error('Supabase showcase image update failed:', error);
      throw error;
    }
  };

  // Customer Enquiries
  const submitEnquiry = async (enquiryData) => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase
          .from('enquiries')
          .insert([enquiryData]);
        if (error) throw error;
        return {
          ...enquiryData,
          status: 'new',
          created_at: new Date().toISOString(),
        };
      } catch (error) {
        console.error('Supabase enquiry submit failed:', error);
        throw error;
      }
    }

    const newEnq = {
      id: `enq-${Date.now()}`,
      status: 'new',
      created_at: new Date().toISOString(),
      ...enquiryData,
    };
    setEnquiries((prev) => {
      const updated = [newEnq, ...prev];
      localStorage.setItem('samath_enquiries', JSON.stringify(updated));
      return updated;
    });
    return newEnq;
  };

  const updateEnquiryStatus = async (id, status) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('enquiries')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (error) {
        console.error('Supabase enquiry update failed:', error);
        throw error;
      }
      setEnquiries((prev) => prev.map((enquiry) => (enquiry.id === id ? data : enquiry)));
      return data;
    }

    setEnquiries((prev) => {
      const updated = prev.map((e) => (e.id === id ? { ...e, status } : e));
      localStorage.setItem('samath_enquiries', JSON.stringify(updated));
      return updated;
    });
  };

  const deleteEnquiry = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('enquiries').delete().eq('id', id).select('id').single();
      if (error) {
        console.error('Supabase enquiry delete failed:', error);
        throw error;
      }
    }

    setEnquiries((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      localStorage.setItem('samath_enquiries', JSON.stringify(updated));
      return updated;
    });
  };

  // Filtered Products computation
  const filteredProducts = products.filter((prod) => {
    if (!prod.is_active) return false;

    // Category match
    const categoryMatch =
      selectedCategory === 'all' ||
      prod.category_id === selectedCategory ||
      prod.category_name?.toLowerCase() === selectedCategory.toLowerCase();

    // Search query match
    const searchMatch =
      !searchQuery ||
      prod.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.short_description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category_name?.toLowerCase().includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <StoreContext.Provider
      value={{
        categories,
        products,
        filteredProducts,
        services,
        banners,
        enquiries,
        siteSettings,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        activeProductModal,
        setActiveProductModal,
        isAdminLoginOpen,
        setIsAdminLoginOpen,
        isAdminDashboardOpen,
        setIsAdminDashboardOpen,
        activeAdminTab,
        setActiveAdminTab,
        // CRUD Methods
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductActive,
        addCategory,
        updateCategory,
        deleteCategory,
        addService,
        updateService,
        deleteService,
        updateBannerImage,
        submitEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        setSiteSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
