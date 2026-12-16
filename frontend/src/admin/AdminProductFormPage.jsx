import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Trash2,
  Save,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { adminService } from '@/services/adminService';
import { slugify } from '@/utils/slugify';
import { COMMON_SIZES, COMMON_COLOURS } from '@/utils/constants';
import { cn } from '@/utils/cn';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function AdminProductFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [loadingInit, setLoadingInit] = useState(true);
  const [categories, setCategories] = useState([]);

  // Product Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [categoryId, setCategoryId] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [existingImages, setExistingImages] = useState([]);
  const [pendingFiles, setPendingFiles] = useState([]); // [{ file, previewUrl }]
  const [sizes, setSizes] = useState([]);
  const [customSize, setCustomSize] = useState('');
  const [colours, setColours] = useState([]);
  const [customColour, setCustomColour] = useState('');
  const [specifications, setSpecifications] = useState([
    { label: 'Fabric', value: '' },
    { label: 'GSM', value: '' },
  ]);
  const [customisationDetails, setCustomisationDetails] = useState('');
  const [isActive, setIsActive] = useState(true);

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function initForm() {
      setLoadingInit(true);
      try {
        const catRes = await adminService.getCategories();
        const allCats = Array.isArray(catRes.categories) ? catRes.categories : [];

        if (isEditMode) {
          const prodRes = await adminService.getProducts({ id });
          const prod = prodRes.product;
          if (!prod) {
            throw new Error('Product not found.');
          }

          if (!cancelled) {
            setCategories(allCats);
            setName(prod.name || '');
            setSlug(prod.slug || '');
            setSlugEditedManually(true);
            setCategoryId(prod.category?._id || prod.category || '');
            setShortDescription(prod.shortDescription || '');
            setDescription(prod.description || '');
            setExistingImages(Array.isArray(prod.images) ? prod.images : []);
            setSizes(Array.isArray(prod.sizes) ? prod.sizes : []);
            setColours(Array.isArray(prod.colours) ? prod.colours : []);
            setSpecifications(
              prod.specifications?.length > 0
                ? prod.specifications.map((s) => ({
                    label: s.label || '',
                    value: s.value || '',
                  }))
                : [{ label: 'Fabric', value: '' }]
            );
            setCustomisationDetails(prod.customisationDetails || '');
            setIsActive(Boolean(prod.isActive));
          }
        } else {
          // For new products, only existing active categories are selectable
          const activeCats = allCats.filter((c) => c.isActive);
          if (!cancelled) {
            setCategories(activeCats);
            if (activeCats.length > 0) {
              setCategoryId(activeCats[0]._id);
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Unable to load product form.');
        }
      } finally {
        if (!cancelled) {
          setLoadingInit(false);
        }
      }
    }

    initForm();
    return () => {
      cancelled = true;
    };
  }, [id, isEditMode]);

  // Revoke blob URLs on unmount
  useEffect(() => {
    return () => {
      pendingFiles.forEach((item) => {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectableCategories = isEditMode
    ? categories.filter((cat) => cat.isActive || cat._id === categoryId)
    : categories.filter((cat) => cat.isActive);

  const handleNameChange = (value) => {
    setName(value);
    if (!slugEditedManually) {
      setSlug(slugify(value));
    }
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validItems = [];
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`"${file.name}" is not a supported format. Use JPG, PNG or WEBP.`);
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError(`"${file.name}" exceeds the 5 MB file size limit.`);
        return;
      }
      validItems.push({
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setError('');
    setPendingFiles((prev) => [...prev, ...validItems]);
    e.target.value = '';
  };

  const handleReplaceExistingImage = (idx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Invalid image format. Use JPG, PNG or WEBP.');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError('Image exceeds 5 MB limit.');
      return;
    }

    setError('');
    // Remove old existing image at idx and queue new replacement file
    setExistingImages((prev) => prev.filter((_, i) => i !== idx));
    setPendingFiles((prev) => [
      ...prev,
      { file, previewUrl: URL.createObjectURL(file) },
    ]);
  };

  const removeExistingImage = (idx) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const removePendingFile = (idx) => {
    setPendingFiles((prev) => {
      const target = prev[idx];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const toggleItemInList = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  const addCustomItem = (rawVal, list, setList, resetInput) => {
    const clean = rawVal.trim();
    if (!clean) return;
    if (!list.includes(clean)) {
      setList([...list, clean]);
    }
    resetInput('');
  };

  const updateSpecRow = (idx, field, val) => {
    setSpecifications((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: val } : row))
    );
  };

  const addSpecRow = () => {
    setSpecifications((prev) => [...prev, { label: '', value: '' }]);
  };

  const removeSpecRow = (idx) => {
    setSpecifications((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Product Name is required.');
      return;
    }

    if (!categoryId) {
      setError('Please select a Product Category.');
      return;
    }

    const cleanSlug = slugify(slug || name);
    if (!cleanSlug) {
      setError('Please enter a valid product slug.');
      return;
    }

    if (existingImages.length === 0 && pendingFiles.length === 0) {
      setError('Please upload at least one product photo.');
      return;
    }

    setSaving(true);
    try {
      let uploadedNewImages = [];
      if (pendingFiles.length > 0) {
        const uploadRes = await adminService.uploadImages(
          pendingFiles.map((item) => item.file),
          'products'
        );
        uploadedNewImages = uploadRes.images || [];
      }

      const finalImages = [...existingImages, ...uploadedNewImages];
      const cleanedSpecs = specifications.filter(
        (s) => s.label.trim() || s.value.trim()
      );

      const payload = {
        name: name.trim(),
        slug: cleanSlug,
        category: categoryId,
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        images: finalImages,
        sizes,
        colours,
        specifications: cleanedSpecs,
        customisationDetails: customisationDetails.trim(),
        isActive,
      };

      if (isEditMode) {
        await adminService.updateProduct(id, payload);
      } else {
        await adminService.createProduct(payload);
      }

      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loadingInit) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Back Link & Title */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-magenta"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
          <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-navy">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </h2>
        </div>
      </div>

      {!isEditMode && selectableCategories.length === 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <p className="font-bold">No Active Categories Available</p>
          <p className="mt-1">
            You need at least one active category before adding a new product.{' '}
            <Link to="/admin/categories?action=new" className="font-bold underline">
              Create or activate a category first.
            </Link>
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {error && (
          <div
            key={error}
            className="animate-toast-in flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Basic Details */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Enter the product name, category and clear wholesale descriptions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="prod-name">
                  Product Name <span className="text-brand-magenta">*</span>
                </Label>
                <Input
                  id="prod-name"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Corporate Honeycomb Pique Polo T-shirt"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-slug">
                  URL Slug{' '}
                  <span className="text-xs font-normal text-slate-400">
                    (auto-generated, editable)
                  </span>
                </Label>
                <Input
                  id="prod-slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugEditedManually(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="corporate-honeycomb-pique-polo-t-shirt"
                  className="font-mono text-xs"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>
                Category <span className="text-brand-magenta">*</span>
              </Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an active category" />
                </SelectTrigger>
                <SelectContent>
                  {selectableCategories.map((cat) => (
                    <SelectItem key={cat._id} value={cat._id}>
                      {cat.name} {!cat.isActive ? '(Currently Inactive)' : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prod-short-desc">Short Description</Label>
              <Textarea
                id="prod-short-desc"
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="1–2 sentence summary shown on product cards..."
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="prod-full-desc">Full Description</Label>
              <Textarea
                id="prod-full-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed description covering fabric feel, durability, stitching and recommended applications..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Multiple Product Images */}
        <Card>
          <CardHeader>
            <CardTitle>Product Images</CardTitle>
            <CardDescription>
              Upload one or more photos (JPG, PNG or WEBP, max 5 MB each). The first photo is
              shown as the main cover image.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5">
              {/* Saved Images */}
              {existingImages.map((img, idx) => (
                <div
                  key={`existing-${idx}`}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-brand-surface"
                >
                  <img
                    src={img.url}
                    alt={`Product ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                  {idx === 0 && (
                    <span className="absolute left-2 top-2 rounded-md bg-brand-navy/85 px-2 py-0.5 text-[10px] font-bold text-white">
                      Main
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-1 bg-white p-1.5 border-t border-slate-100">
                    <label className="cursor-pointer rounded-md px-2 py-1 text-[11px] font-bold text-brand-navy hover:bg-brand-surface">
                      Replace
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleReplaceExistingImage(idx, e)}
                        className="sr-only"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeExistingImage(idx)}
                      className="rounded-md p-1 text-red-600 hover:bg-red-50"
                      aria-label="Remove image"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Newly Selected Previews (Before Saving) */}
              {pendingFiles.map((item, idx) => (
                <div
                  key={`pending-${item.previewUrl}-${idx}`}
                  className="animate-image-crossfade relative overflow-hidden rounded-xl border-2 border-brand-magenta/40 bg-brand-surface"
                >
                  <img
                    src={item.previewUrl}
                    alt={`New upload preview ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                  <span className="absolute left-2 top-2 rounded-md bg-brand-magenta px-2 py-0.5 text-[10px] font-bold text-white">
                    New Preview
                  </span>
                  <button
                    type="button"
                    onClick={() => removePendingFile(idx)}
                    className="absolute right-2 top-2 rounded-full bg-white/90 p-1 text-red-600 shadow-xs hover:bg-white"
                    aria-label="Remove preview image"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              {/* Upload Trigger Tile */}
              <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-brand-surface/50 p-4 text-center transition-colors hover:border-brand-magenta hover:bg-brand-magenta-light/40">
                <Upload className="h-6 w-6 text-brand-magenta" />
                <span className="text-xs font-bold text-brand-navy">Add Photos</span>
                <span className="text-[10px] text-slate-400">JPG, PNG, WEBP</span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFilesSelected}
                  className="sr-only"
                />
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Section 3: Sizes & Colours */}
        <Card>
          <CardHeader>
            <CardTitle>Sizes &amp; Colours</CardTitle>
            <CardDescription>
              Click to select available sizes and colours, or add custom options.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Available Sizes */}
            <div className="space-y-3">
              <Label>Available Sizes</Label>
              <div className="flex flex-wrap gap-2">
                {COMMON_SIZES.map((sz) => {
                  const active = sizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleItemInList(sizes, setSizes, sz)}
                      className={cn(
                        'rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors',
                        active
                          ? 'border-brand-magenta bg-brand-magenta text-white'
                          : 'border-slate-200 bg-white text-brand-navy hover:bg-brand-surface'
                      )}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {/* Selected Custom Sizes + Input */}
              <div className="flex flex-wrap items-center gap-2">
                {sizes
                  .filter((sz) => !COMMON_SIZES.includes(sz))
                  .map((sz) => (
                    <span
                      key={sz}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-magenta text-white px-3 py-1.5 text-xs font-bold"
                    >
                      {sz}
                      <button
                        type="button"
                        onClick={() => setSizes(sizes.filter((s) => s !== sz))}
                        aria-label={`Remove ${sz}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                <div className="flex items-center gap-2">
                  <Input
                    value={customSize}
                    onChange={(e) => setCustomSize(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomItem(customSize, sizes, setSizes, setCustomSize);
                      }
                    }}
                    placeholder="Add custom size (e.g. 4XL)"
                    className="h-9 w-48 text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addCustomItem(customSize, sizes, setSizes, setCustomSize)}
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>

            {/* Available Colours */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <Label>Available Colours</Label>
              <div className="flex flex-wrap gap-2">
                {COMMON_COLOURS.map((col) => {
                  const active = colours.includes(col);
                  return (
                    <button
                      key={col}
                      type="button"
                      onClick={() => toggleItemInList(colours, setColours, col)}
                      className={cn(
                        'rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-colors',
                        active
                          ? 'border-brand-navy bg-brand-navy text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-brand-surface'
                      )}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {colours
                  .filter((col) => !COMMON_COLOURS.includes(col))
                  .map((col) => (
                    <span
                      key={col}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy text-white px-3 py-1.5 text-xs font-bold"
                    >
                      {col}
                      <button
                        type="button"
                        onClick={() => setColours(colours.filter((c) => c !== col))}
                        aria-label={`Remove ${col}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                <div className="flex items-center gap-2">
                  <Input
                    value={customColour}
                    onChange={(e) => setCustomColour(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomItem(customColour, colours, setColours, setCustomColour);
                      }
                    }}
                    placeholder="Add custom colour..."
                    className="h-9 w-48 text-xs"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      addCustomItem(customColour, colours, setColours, setCustomColour)
                    }
                  >
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Specifications & Customisation */}
        <Card>
          <CardHeader>
            <CardTitle>Specifications &amp; Customisation</CardTitle>
            <CardDescription>
              Add technical garment details (such as Fabric, GSM, Fit, Minimum Order Quantity) and
              custom branding options.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Specifications</Label>
                <Button type="button" variant="outline" size="sm" onClick={addSpecRow}>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Row</span>
                </Button>
              </div>

              <div className="space-y-2.5">
                {specifications.map((row, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <Input
                      value={row.label}
                      onChange={(e) => updateSpecRow(idx, 'label', e.target.value)}
                      placeholder="Label (e.g. Fabric)"
                      className="w-1/3"
                    />
                    <Input
                      value={row.value}
                      onChange={(e) => updateSpecRow(idx, 'value', e.target.value)}
                      placeholder="Detail (e.g. 220 GSM Combed Cotton Pique)"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSpecRow(idx)}
                      className="text-slate-400 hover:text-red-600 shrink-0"
                      aria-label="Remove specification row"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-4 border-t border-slate-100">
              <Label htmlFor="prod-customisation">Customisation Details</Label>
              <Textarea
                id="prod-customisation"
                rows={3}
                value={customisationDetails}
                onChange={(e) => setCustomisationDetails(e.target.value)}
                placeholder="e.g. Custom chest logo embroidery, back screen printing, sublimation graphics and custom collar tipping available."
              />
            </div>

            {/* Product Visibility Switch */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-brand-surface/70 px-4 py-3.5">
              <div>
                <p className="text-sm font-bold text-brand-navy">Product Status</p>
                <p className="text-xs text-slate-500">
                  {isActive
                    ? 'Active – visible on public website (when its category is also active)'
                    : 'Inactive – hidden from public website'}
                </p>
              </div>
              <Switch checked={isActive} onCheckedChange={setIsActive} />
            </div>
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pb-8">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => navigate('/admin/products')}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="lg"
            disabled={saving || (!isEditMode && selectableCategories.length === 0)}
          >
            <Save className="h-4 w-4" />
            <span>
              {saving
                ? 'Saving Product...'
                : isEditMode
                ? 'Save Product Changes'
                : 'Publish Product'}
            </span>
          </Button>
        </div>
      </form>
    </div>
  );
}
