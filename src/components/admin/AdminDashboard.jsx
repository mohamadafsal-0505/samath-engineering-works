import React, { useState } from 'react';
import {
  X,
  LayoutDashboard,
  Package,
  Layers,
  Wrench,
  Inbox,
  Settings,
  Image,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Eye,
  EyeOff,
  ExternalLink,
  MessageCircle,
  Phone,
  Database,
  Building,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { openWhatsApp, getWhatsAppLink } from '../../utils/whatsapp';

export default function AdminDashboard({ onClose }) {
  const { user, logout, isSupabaseConfigured } = useAuth();
  const {
    isAdminDashboardOpen,
    setIsAdminDashboardOpen,
    activeAdminTab,
    setActiveAdminTab,
    products,
    categories,
    services,
    banners,
    enquiries,
    siteSettings,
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
    updateEnquiryStatus,
    deleteEnquiry,
    setSiteSettings,
  } = useStore();

  // State for Add/Edit Product Modal
  const [editingProduct, setEditingProduct] = useState(null);
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [productSaveError, setProductSaveError] = useState('');
  const [productImageFile, setProductImageFile] = useState(null);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productFormData, setProductFormData] = useState({
    name: '',
    category_id: '',
    short_description: '',
    description: '',
    image: '',
    price_text: 'Price on Enquiry',
    is_active: true,
  });

  // State for Category Modal
  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categorySaveError, setCategorySaveError] = useState('');
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    slug: '',
    image: '',
    description: '',
  });

  // State for Service Modal
  const [serviceFormOpen, setServiceFormOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [serviceSaveError, setServiceSaveError] = useState('');
  const [serviceFormData, setServiceFormData] = useState({
    title: '',
    short_description: '',
    full_description: '',
    image: '',
    icon_name: 'Wrench',
  });
  const [savingBannerId, setSavingBannerId] = useState(null);
  const [bannerSaveError, setBannerSaveError] = useState('');
  const [enquiryActionError, setEnquiryActionError] = useState('');

  if (!isAdminDashboardOpen) return null;

  // Handlers for Products
  const handleOpenNewProduct = () => {
    setEditingProduct(null);
    setProductSaveError('');
    setProductImageFile(null);
    setProductFormData({
      name: '',
      category_id: categories[0]?.id || '',
      short_description: '',
      description: '',
      image: '',
      price_text: 'Price on Enquiry',
      is_active: true,
    });
    setProductFormOpen(true);
  };

  const handleEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductSaveError('');
    setProductImageFile(null);
    setProductFormData({
      name: prod.name,
      category_id: prod.category_id,
      short_description: prod.short_description || '',
      description: prod.description || '',
      image: prod.image || prod.image_url || '',
      price_text: prod.price_text || 'Price on Enquiry',
      is_active: prod.is_active !== false,
    });
    setProductFormOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const cat = categories.find((c) => c.id === productFormData.category_id);
    const payload = {
      ...productFormData,
      imageFile: productImageFile,
      category_name: cat ? cat.name : 'General',
    };

    setProductSaveError('');
    setIsSavingProduct(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
      } else {
        await addProduct(payload);
      }
      setProductImageFile(null);
      setProductFormOpen(false);
    } catch (error) {
      setProductSaveError(error?.message || 'Could not save the product. Check the browser console for details.');
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleBannerImageUpload = async (banner, file) => {
    if (!file) return;
    setBannerSaveError('');
    setSavingBannerId(banner.id);
    try {
      await updateBannerImage(banner.id, file);
    } catch (error) {
      setBannerSaveError(`Could not update "${banner.title}": ${error?.message || 'Please try again.'}`);
    } finally {
      setSavingBannerId(null);
    }
  };

  const handleToggleProductActive = async (productId) => {
    try {
      await toggleProductActive(productId);
    } catch (error) {
      window.alert(`Product visibility was not updated: ${error?.message || 'Check the browser console for details.'}`);
    }
  };

  const handleCloseDashboard = () => {
    setIsAdminDashboardOpen(false);
    if (onClose) onClose();
  };

  // Handlers for Categories
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    const slug = categoryFormData.slug || categoryFormData.name.toLowerCase().replace(/\s+/g, '-');
    const categoryData = {
      name: categoryFormData.name,
      slug,
      image: categoryFormData.image,
      description: categoryFormData.description,
    };
    setCategorySaveError('');
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, categoryData);
      } else {
        await addCategory({
          ...categoryData,
          image: categoryData.image || 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop',
        });
      }
      setEditingCategory(null);
      setCategoryFormData({ name: '', slug: '', image: '', description: '' });
      setCategoryFormOpen(false);
    } catch (error) {
      setCategorySaveError(error?.message || 'Could not save the category. Check the browser console for details.');
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategorySaveError('');
    setCategoryFormData({
      name: category.name || '',
      slug: category.slug || '',
      image: category.image || '',
      description: category.description || '',
    });
    setCategoryFormOpen(true);
  };

  const handleOpenNewCategory = () => {
    setEditingCategory(null);
    setCategorySaveError('');
    setCategoryFormData({ name: '', slug: '', image: '', description: '' });
    setCategoryFormOpen(true);
  };

  // Handlers for Services
  const handleEditService = (srv) => {
    setEditingService(srv);
    setServiceSaveError('');
    setServiceFormData({
      title: srv.title,
      short_description: srv.short_description,
      full_description: srv.full_description || '',
      image: srv.image || '',
      icon_name: srv.icon_name || 'Wrench',
    });
    setServiceFormOpen(true);
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    setServiceSaveError('');
    try {
      if (editingService) {
        await updateService(editingService.id, serviceFormData);
      } else {
        await addService(serviceFormData);
      }
      setServiceFormOpen(false);
    } catch (error) {
      setServiceSaveError(error?.message || 'Could not save the service. Please try again.');
    }
  };

  const handleDeleteEnquiry = async (id) => {
    setEnquiryActionError('');
    try {
      await deleteEnquiry(id);
    } catch (error) {
      setEnquiryActionError(error?.message || 'Could not delete the enquiry. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/95 text-white flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#101012] border-b md:border-b-0 md:border-r border-[#222226] flex flex-col justify-between shrink-0">
        <div>
          {/* Logo / Title */}
          <div className="p-4 sm:p-5 border-b border-[#222226] flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <img src="/logo-icon.svg" alt="SAMATH" className="w-8 h-8 object-contain" />
              <div>
                <span className="text-xs font-black tracking-widest text-[#F5B942] uppercase font-mono block">
                  SAMATH ADMIN
                </span>
                <span className="text-[10px] text-zinc-400">Control Center</span>
              </div>
            </div>

            <button
              onClick={handleCloseDashboard}
              className="md:hidden p-1.5 rounded-lg bg-zinc-800 text-zinc-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            <button
              onClick={() => setActiveAdminTab('overview')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'overview'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveAdminTab('products')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'products'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Package className="w-4 h-4" />
                <span>Products</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeAdminTab === 'products' ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {products.length}
              </span>
            </button>

            <button
              onClick={() => setActiveAdminTab('categories')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'categories'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Layers className="w-4 h-4" />
                <span>Categories</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeAdminTab === 'categories' ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {categories.length}
              </span>
            </button>

            <button
              onClick={() => setActiveAdminTab('services')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'services'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Services</span>
            </button>

            <button
              onClick={() => setActiveAdminTab('showcase')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'showcase'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Image className="w-4 h-4" />
                <span>Showcase</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeAdminTab === 'showcase' ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {banners.length}
              </span>
            </button>

            <button
              onClick={() => setActiveAdminTab('enquiries')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'enquiries'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Inbox className="w-4 h-4" />
                <span>Enquiries</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeAdminTab === 'enquiries' ? 'bg-black/20 text-black font-bold' : 'bg-zinc-800 text-[#F5B942]'
              }`}>
                {enquiries.length}
              </span>
            </button>

            <button
              onClick={() => setActiveAdminTab('settings')}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeAdminTab === 'settings'
                  ? 'bg-gold-gradient text-black shadow-gold-glow-sm'
                  : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* User Session Footer */}
        <div className="p-4 border-t border-[#222226] bg-[#0c0c0e]">
          <div className="flex items-center justify-between">
            <div className="truncate">
              <span className="text-[11px] font-bold text-white block truncate">
                {user?.email || 'admin@samath.com'}
              </span>
              <span className="text-[10px] text-[#F5B942] font-mono">
                {isSupabaseConfigured ? 'Supabase Live' : 'Local Storage Mode'}
              </span>
            </div>

            <button
              onClick={logout}
              title="Sign Out"
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-950 hover:text-red-400 text-zinc-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-y-auto bg-[#0a0a0c]">
        
        {/* Top Header Bar */}
        <header className="h-16 border-b border-[#222226] px-6 flex items-center justify-between bg-[#101012]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <h1 className="text-base font-bold text-white uppercase tracking-wider font-mono">
              {activeAdminTab.toUpperCase()}
            </h1>
            <span className="text-xs text-zinc-500">|</span>
            <span className="text-xs text-zinc-400">
              SAMATH SALON COSMETICSManagement Dashboard
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCloseDashboard}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#F5B942]/15 text-[#F5B942] hover:bg-[#F5B942] hover:text-black text-xs font-semibold transition-all border border-[#F5B942]/40"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </button>
          </div>
        </header>

        {/* Tab Views */}
        <div className="p-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeAdminTab === 'overview' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="bg-[#121214] border border-[#222226] p-5 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-zinc-400 font-semibold uppercase">Total Products</span>
                      <h3 className="text-3xl font-black text-white mt-1">{products.length}</h3>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/10 text-[#F5B942]">
                      <Package className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="text-[11px] text-emerald-400 mt-2 block font-medium">
                    {products.filter((p) => p.is_active !== false).length} active in catalogue
                  </span>
                </div>

                <div className="bg-[#121214] border border-[#222226] p-5 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-zinc-400 font-semibold uppercase">Categories</span>
                      <h3 className="text-3xl font-black text-white mt-1">{categories.length}</h3>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/10 text-[#F5B942]">
                      <Layers className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-400 mt-2 block font-medium">
                    {categories.filter((category) => category.is_active !== false).length} active categories
                  </span>
                </div>

                <div className="bg-[#121214] border border-[#222226] p-5 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-zinc-400 font-semibold uppercase">Services</span>
                      <h3 className="text-3xl font-black text-white mt-1">{services.length}</h3>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/10 text-[#F5B942]">
                      <Wrench className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-400 mt-2 block font-medium">
                    Sharpening, Grinder &amp; Stove Repair
                  </span>
                </div>

                <div className="bg-[#121214] border border-[#222226] p-5 rounded-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-zinc-400 font-semibold uppercase">Total Enquiries</span>
                      <h3 className="text-3xl font-black text-[#F5B942] mt-1">
                        {enquiries.length}
                      </h3>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/10 text-[#F5B942]">
                      <Inbox className="w-6 h-6" />
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-400 mt-2 block font-medium">
                    {enquiries.length} general and service enquiries
                  </span>
                </div>

              </div>

              {/* Database and System Status Banner */}
              <div className="p-4 rounded-xl bg-[#141418] border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Database className="w-5 h-5 text-[#F5B942]" />
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      Backend Status: {isSupabaseConfigured ? 'Supabase Cloud (PostgreSQL)' : 'Local Storage Mode'}
                    </h4>
                    <p className="text-[11px] text-zinc-400">
                      {isSupabaseConfigured
                        ? 'Full live synchronization active with Row Level Security (RLS).'
                        : 'Using client-side persistence. Add Supabase keys to .env to connect directly to your PostgreSQL database!'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveAdminTab('products')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#F5B942] text-black font-bold text-xs"
                >
                  Manage Products
                </button>
              </div>

              {/* Recent Enquiries Preview */}
              <div className="bg-[#121214] border border-[#222226] rounded-2xl p-5">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center justify-between">
                  <span>Recent Customer Enquiries</span>
                  <button
                    onClick={() => setActiveAdminTab('enquiries')}
                    className="text-xs text-[#F5B942] hover:underline"
                  >
                    View All →
                  </button>
                </h3>

                {enquiries.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-6 text-center">
                    No enquiries recorded yet. Contact form submissions will appear here.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {enquiries.slice(0, 3).map((enquiry) => (
                      <div
                        key={enquiry.id}
                        className="p-3 rounded-xl bg-black/40 border border-zinc-800 flex items-center justify-between text-xs"
                      >
                        <div>
                          <strong className="text-white">{enquiry.customer_name}</strong>
                          <span className="text-zinc-400 ml-2 font-mono">{enquiry.phone}</span>
                          <p className="text-zinc-400 mt-1 line-clamp-1">{enquiry.message}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => openWhatsApp(getWhatsAppLink(`Hello ${enquiry.customer_name}, regarding your enquiry with SAMATH ENGINEERING WORKS:`))}
                            className="p-1 rounded bg-[#25D366] text-white"
                            aria-label={`Reply to ${enquiry.customer_name}`}
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-white" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS */}
          {activeAdminTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Product Inventory</h2>
                  <p className="text-xs text-zinc-400">Add, edit, toggle visibility, and update pricing descriptions</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Filter products by category"
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="bg-[#121214] border border-zinc-700 rounded-xl px-3 py-2 text-xs text-zinc-200"
                  >
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleOpenNewProduct}
                    className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gold-gradient text-black font-bold text-xs shadow-gold-glow-sm hover:brightness-105"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Product</span>
                  </button>
                </div>
              </div>

              {/* Product Table */}
              <div className="bg-[#121214] border border-[#222226] rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-black/60 border-b border-[#222226] text-zinc-400 uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Pricing</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222226]">
                    {products.filter((product) => productCategoryFilter === 'all' || product.category_id === productCategoryFilter).map((prod) => (
                      <tr key={prod.id} className="hover:bg-zinc-900/40">
                        <td className="py-3 px-4 flex items-center space-x-3">
                          <img
                            src={prod.image || '/reference-full.jpg'}
                            alt={prod.name}
                            className="w-10 h-10 object-contain rounded-lg bg-black border border-zinc-800 p-1"
                          />
                          <div>
                            <span className="font-bold text-white block">{prod.name}</span>
                            <span className="text-[11px] text-zinc-400 line-clamp-1">{prod.short_description}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-zinc-300">
                          {prod.category_name || 'General'}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-[#F5B942]/10 text-[#F5B942] border border-[#F5B942]/30 font-medium">
                            {prod.price_text || 'Price on Enquiry'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleToggleProductActive(prod.id)}
                            className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              prod.is_active !== false
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {prod.is_active !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            <span>{prod.is_active !== false ? 'Active' : 'Hidden'}</span>
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleEditProduct(prod)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-[#F5B942] hover:text-black text-zinc-300 transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete product "${prod.name}"?`)) {
                                deleteProduct(prod.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-900 hover:text-red-300 text-zinc-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeAdminTab === 'categories' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Product Categories</h2>
                  <p className="text-xs text-zinc-400">Organize and display product classification cards</p>
                </div>
                <button
                  onClick={handleOpenNewCategory}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gold-gradient text-black font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Category</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-[#121214] border border-[#222226] rounded-xl p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <img
                        src={cat.image || '/reference-full.jpg'}
                        alt={cat.name}
                        className="w-12 h-12 object-contain rounded-lg bg-black p-1 border border-zinc-800"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white">{cat.name}</h4>
                        <span className="text-[10px] text-zinc-500 font-mono">{cat.slug}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleEditCategory(cat)}
                        aria-label={`Edit ${cat.name}`}
                        className="p-1.5 rounded-lg bg-zinc-800 hover:bg-[#F5B942] hover:text-black text-zinc-300 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete category "${cat.name}"?`)) {
                            deleteCategory(cat.id);
                          }
                        }}
                        aria-label={`Delete ${cat.name}`}
                        className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-900 text-zinc-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeAdminTab === 'services' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Repair &amp; Engineering Services</h2>
                  <p className="text-xs text-zinc-400">Scissor sharpening, mixer grinder rewinding, gas stove overhaul</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-[#121214] border border-[#222226] rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="text-base font-bold text-[#F5B942]">{srv.title}</h3>
                        <button
                          onClick={() => handleEditService(srv)}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-[#F5B942] hover:text-black text-zinc-300"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-300 mt-2">{srv.short_description}</p>
                      <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">{srv.full_description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                      <span>WhatsApp Link Enabled</span>
                      <span className="text-[#F5B942]">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SHOWCASE */}
          {activeAdminTab === 'showcase' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-white">Homepage Showcase Images</h2>
                <p className="text-xs text-zinc-400">
                  Upload a new image to replace the image on each carousel slide.
                </p>
              </div>

              {!isSupabaseConfigured && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                  Connect Supabase to upload showcase images. Uploads are stored in the public media bucket.
                </div>
              )}
              {bannerSaveError && (
                <div role="alert" className="rounded-xl border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-200">
                  {bannerSaveError}
                </div>
              )}

              {banners.length === 0 ? (
                <div className="rounded-xl bg-[#121214] p-6 text-center text-xs text-zinc-500">
                  No showcase slides are available to update.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {banners.map((banner) => (
                    <div key={banner.id} className="overflow-hidden rounded-2xl border border-[#222226] bg-[#121214]">
                      <img
                        src={banner.image || banner.image_url || '/reference-full.jpg'}
                        alt={banner.title}
                        className="aspect-[16/9] w-full bg-black object-cover"
                      />
                      <div className="space-y-3 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-white">{banner.title}</h3>
                          <p className="mt-1 text-xs text-zinc-400">{banner.subtitle}</p>
                        </div>
                        <label className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                          !isSupabaseConfigured || savingBannerId !== null
                            ? 'cursor-not-allowed bg-zinc-800 text-zinc-500'
                            : 'bg-gold-gradient text-black hover:brightness-105'
                        }`}>
                          <Image className="h-4 w-4" />
                          <span>{savingBannerId === banner.id ? 'Uploading image...' : 'Choose replacement image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            disabled={!isSupabaseConfigured || savingBannerId !== null}
                            onChange={(event) => {
                              const file = event.target.files?.[0];
                              handleBannerImageUpload(banner, file);
                              event.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: ENQUIRIES */}
          {activeAdminTab === 'enquiries' && (
            <div className="space-y-4">
              {enquiryActionError && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200">
                  {enquiryActionError}
                </p>
              )}
              <div>
                <h3 className="text-base font-bold text-white mb-3 flex items-center space-x-2">
                  <Inbox className="w-4 h-4 text-[#F5B942]" />
                  <span>Customer Enquiries ({enquiries.length})</span>
                </h3>

                {enquiries.length === 0 ? (
                  <div className="p-6 rounded-xl bg-[#121214] text-center text-xs text-zinc-500">
                    No enquiries recorded yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-[#121214] border border-[#222226] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="text-sm font-bold text-white">{enq.customer_name}</h4>
                            <span className="text-xs text-zinc-400 font-mono">{enq.phone}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-300 uppercase">
                              {enq.status || 'new'}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 mt-1">
                            {enq.message}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <button
                            onClick={() => openWhatsApp(getWhatsAppLink(`Hello ${enq.customer_name}, regarding your enquiry with SAMATH ENGINEERING WORKS:`))}
                            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-bold text-xs"
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-white" />
                            <span>Reply</span>
                          </button>
                          <button
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-900 text-zinc-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 7: SETTINGS */}
          {activeAdminTab === 'settings' && (
            <div className="max-w-2xl bg-[#121214] border border-[#222226] rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-white mb-2">Store &amp; Contact Settings</h2>
              
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Business Name</label>
                <input
                  type="text"
                  value={siteSettings.business_name}
                  onChange={(e) => setSiteSettings({ ...siteSettings, business_name: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Tagline</label>
                <input
                  type="text"
                  value={siteSettings.tagline}
                  onChange={(e) => setSiteSettings({ ...siteSettings, tagline: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">WhatsApp Number (with Country Code)</label>
                  <input
                    type="text"
                    value={siteSettings.whatsapp_number}
                    onChange={(e) => setSiteSettings({ ...siteSettings, whatsapp_number: e.target.value })}
                    className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">Display Phone Number</label>
                  <input
                    type="text"
                    value={siteSettings.display_phone}
                    onChange={(e) => setSiteSettings({ ...siteSettings, display_phone: e.target.value })}
                    className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1">Workshop Address &amp; PIN Code</label>
                <input
                  type="text"
                  value={siteSettings.address}
                  onChange={(e) => setSiteSettings({ ...siteSettings, address: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <button
                onClick={() => alert('Settings saved successfully!')}
                className="px-5 py-2.5 rounded-xl bg-gold-gradient text-black font-bold text-xs shadow-gold-glow-sm"
              >
                Save Settings
              </button>
            </div>
          )}

        </div>
      </main>

      {/* Add / Edit Product Modal */}
      {productFormOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#121214] border border-[#F5B942]/60 rounded-2xl overflow-hidden shadow-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              {productSaveError && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-red-300">
                  Product was not saved: {productSaveError}
                </p>
              )}
              <div>
                <label className="block text-zinc-400 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={productFormData.name}
                  onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                  placeholder="e.g. Japanese 440C Barber Shear 6.5 Inch"
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Category *</label>
                  <select
                    value={productFormData.category_id}
                    onChange={(e) => setProductFormData({ ...productFormData, category_id: e.target.value })}
                    className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3 py-2 text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1">Price Text</label>
                  <input
                    type="text"
                    value={productFormData.price_text}
                    onChange={(e) => setProductFormData({ ...productFormData, price_text: e.target.value })}
                    placeholder="Price on Enquiry"
                    className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Image URL</label>
                <input
                  type="text"
                  value={productFormData.image}
                  onChange={(e) => setProductFormData({ ...productFormData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Or upload product image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    if (file && !file.type.startsWith('image/')) {
                      setProductSaveError('Please choose a valid image file.');
                      e.target.value = '';
                      setProductImageFile(null);
                      return;
                    }
                    setProductSaveError('');
                    setProductImageFile(file);
                  }}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-zinc-200"
                />
                <p className="mt-1 text-[10px] text-zinc-500">
                  Uploaded images are saved to Supabase Storage. If both fields are filled, the uploaded image is used.
                </p>
                {productImageFile && (
                  <p className="mt-1 text-[10px] text-zinc-400">{productImageFile.name}</p>
                )}
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Short Description</label>
                <input
                  type="text"
                  value={productFormData.short_description}
                  onChange={(e) => setProductFormData({ ...productFormData, short_description: e.target.value })}
                  placeholder="Highlights for catalogue card..."
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Full Description</label>
                <textarea
                  rows={3}
                  value={productFormData.description}
                  onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
                  placeholder="Detailed specifications, blade alloy, motor RPM, warranty..."
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white resize-none"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="prodActive"
                  checked={productFormData.is_active}
                  onChange={(e) => setProductFormData({ ...productFormData, is_active: e.target.checked })}
                  className="rounded text-[#F5B942]"
                />
                <label htmlFor="prodActive" className="text-zinc-300">
                  Visible in public storefront
                </label>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setProductImageFile(null);
                    setProductFormOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300"
                  disabled={isSavingProduct}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gold-gradient text-black font-bold shadow-gold-glow-sm"
                  disabled={isSavingProduct}
                >
                  {isSavingProduct ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {categoryFormOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-[#121214] border border-[#F5B942]/60 rounded-2xl overflow-hidden shadow-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4">{editingCategory ? 'Edit Category' : 'Add New Category'}</h3>
            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              {categorySaveError && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-red-300">
                  Category was not saved: {categorySaveError}
                </p>
              )}
              <div>
                <label className="block text-zinc-400 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryFormData.name}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                  placeholder="e.g. Industrial Cutting Blades"
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Slug</label>
                <input
                  type="text"
                  value={categoryFormData.slug}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, slug: e.target.value })}
                  placeholder="Generated from category name if blank"
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Image URL</label>
                <input
                  type="text"
                  value={categoryFormData.image}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={categoryFormData.description}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white resize-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setCategoryFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gold-gradient text-black font-bold shadow-gold-glow-sm"
                >
                  {editingCategory ? 'Update Category' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Service Modal */}
      {serviceFormOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-[#121214] border border-[#F5B942]/60 rounded-2xl overflow-hidden shadow-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4">Edit Service</h3>
            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              {serviceSaveError && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-red-200">
                  {serviceSaveError}
                </p>
              )}
              <div>
                <label className="block text-zinc-400 mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={serviceFormData.title}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, title: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Short Description *</label>
                <input
                  type="text"
                  required
                  value={serviceFormData.short_description}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, short_description: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Full Service Description</label>
                <textarea
                  rows={4}
                  value={serviceFormData.full_description}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, full_description: e.target.value })}
                  className="w-full bg-black/60 border border-zinc-700 rounded-xl px-3.5 py-2 text-white resize-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setServiceFormOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gold-gradient text-black font-bold shadow-gold-glow-sm"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
