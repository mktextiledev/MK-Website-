import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  FolderKanban,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { adminService } from '@/services/adminService';
import { slugify } from '@/utils/slugify';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function AdminCategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Form Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [description, setDescription] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [existingImage, setExistingImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  // Delete Confirmation Modal State
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.getCategories();
      setCategories(Array.isArray(res.categories) ? res.categories : []);
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || 'Failed to load categories.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openCreateModal = useCallback(() => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setSlugEditedManually(false);
    setDescription('');
    setIsActive(true);
    setExistingImage(null);
    setSelectedFile(null);
    setPreviewUrl('');
    setFormError('');
    setModalOpen(true);
  }, []);

  useEffect(() => {
    if (searchParams.get('action') === 'new') {
      openCreateModal();
      const next = new URLSearchParams(searchParams);
      next.delete('action');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams, openCreateModal]);

  // Clean up object URLs on unmount/change
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setName(cat.name || '');
    setSlug(cat.slug || '');
    setSlugEditedManually(true);
    setDescription(cat.description || '');
    setIsActive(Boolean(cat.isActive));
    setExistingImage(cat.image || null);
    setSelectedFile(null);
    setPreviewUrl(cat.image?.url || '');
    setFormError('');
    setModalOpen(true);
  };

  const handleNameChange = (value) => {
    setName(value);
    if (!slugEditedManually) {
      setSlug(slugify(value));
    }
  };

  const handleSlugChange = (value) => {
    setSlugEditedManually(true);
    setSlug(slugify(value));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFormError('Invalid image format. Please choose a JPG, PNG or WEBP file.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setFormError('Image size exceeds 5 MB. Please choose a smaller image.');
      return;
    }

    setFormError('');
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Category name must be at least 2 characters.');
      return;
    }

    const cleanSlug = slugify(slug || name);
    if (!cleanSlug) {
      setFormError('Please provide a valid slug.');
      return;
    }

    if (!selectedFile && !existingImage?.url) {
      setFormError('Please upload a category image.');
      return;
    }

    setSaving(true);
    try {
      let imagePayload = existingImage;

      if (selectedFile) {
        const uploadRes = await adminService.uploadImages([selectedFile], 'categories');
        imagePayload = uploadRes.image;
      }

      const payload = {
        name: name.trim(),
        slug: cleanSlug,
        description: description.trim(),
        image: imagePayload,
        isActive,
      };

      if (editingCategory) {
        await adminService.updateCategory(editingCategory._id, payload);
        setFeedback({ type: 'success', message: `Category "${payload.name}" updated.` });
      } else {
        await adminService.createCategory(payload);
        setFeedback({ type: 'success', message: `Category "${payload.name}" added.` });
      }

      setModalOpen(false);
      await fetchCategories();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Unable to save category. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (cat) => {
    try {
      const nextStatus = !cat.isActive;
      await adminService.updateCategory(cat._id, { isActive: nextStatus });
      setCategories((prev) =>
        prev.map((item) => (item._id === cat._id ? { ...item, isActive: nextStatus } : item))
      );
      setFeedback({
        type: 'success',
        message: `"${cat.name}" is now ${nextStatus ? 'Active' : 'Inactive'}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || 'Failed to update category status.',
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminService.deleteCategory(deleteTarget._id);
      setFeedback({
        type: 'success',
        message: `Category "${deleteTarget.name}" deleted.`,
      });
      setDeleteTarget(null);
      await fetchCategories();
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.response?.data?.message || 'Unable to delete category.',
      });
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
            Product Categories
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Add, edit, activate or deactivate apparel categories shown on the public website.
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </Button>
      </div>

      {/* Feedback Banner */}
      {feedback.message && (
        <div
          key={feedback.message}
          className={`animate-toast-in flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {feedback.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback({ type: '', message: '' })}
            className="text-xs font-bold underline opacity-75 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Categories Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Skeleton key={idx} className="h-14 w-full" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="p-12 text-center">
              <FolderKanban className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-3 text-lg font-bold text-brand-navy">No Categories Yet</h3>
              <p className="mt-1 text-sm text-slate-500">
                Create your first product category (for example, Polo T-shirt or School Uniform).
              </p>
              <Button onClick={openCreateModal} className="mt-5">
                <Plus className="h-4 w-4" />
                <span>Add Category</span>
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Image</TableHead>
                  <TableHead>Category Name</TableHead>
                  <TableHead className="hidden md:table-cell">Short Description</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((cat) => (
                  <TableRow key={cat._id}>
                    <TableCell>
                      <img
                        src={cat.image?.url || '/images/cat-polo.jpg'}
                        alt={cat.name}
                        className="h-12 w-12 rounded-xl object-cover border border-slate-200"
                      />
                    </TableCell>
                    <TableCell>
                      <p className="font-bold text-brand-navy">{cat.name}</p>
                      <p className="text-xs text-slate-400 font-mono">/{cat.slug}</p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell max-w-xs">
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {cat.description || '—'}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{cat.productCount || 0} items</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Switch
                          checked={Boolean(cat.isActive)}
                          onCheckedChange={() => handleToggleStatus(cat)}
                          aria-label={`Toggle status for ${cat.name}`}
                        />
                        <Badge variant={cat.isActive ? 'success' : 'inactive'}>
                          {cat.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditModal(cat)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeleteTarget(cat)}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add / Edit Category Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </DialogTitle>
            <DialogDescription>
              Inactive categories are automatically hidden from the public website.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveCategory} className="space-y-4">
            {formError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="cat-name">
                Category Name <span className="text-brand-magenta">*</span>
              </Label>
              <Input
                id="cat-name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Polo T-shirt"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cat-slug">
                URL Slug <span className="text-xs font-normal text-slate-400">(auto-generated, editable)</span>
              </Label>
              <Input
                id="cat-slug"
                value={slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                placeholder="e.g. polo-t-shirt"
                className="font-mono text-xs"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cat-desc">Short Description</Label>
              <Textarea
                id="cat-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of products in this category..."
              />
            </div>

            {/* Category Image Upload & Preview */}
            <div className="space-y-2">
              <Label>
                Category Image <span className="text-brand-magenta">*</span>
              </Label>

              <div className="flex items-center gap-4">
                {previewUrl ? (
                  <img
                    key={previewUrl}
                    src={previewUrl}
                    alt="Category preview"
                    className="animate-image-crossfade h-20 w-20 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-brand-surface text-xs text-slate-400 shrink-0">
                    No Image
                  </div>
                )}

                <div className="flex-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy shadow-2xs hover:bg-brand-surface">
                    <Upload className="h-4 w-4 text-brand-magenta" />
                    <span>{previewUrl ? 'Replace Image' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    JPG, PNG or WEBP (Max 5 MB).
                  </p>
                </div>
              </div>
            </div>

            {/* Status Switch */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-brand-surface/70 px-4 py-3">
              <div>
                <p className="text-sm font-bold text-brand-navy">Category Status</p>
                <p className="text-xs text-slate-500">
                  {isActive
                    ? 'Active – visible on public website'
                    : 'Inactive – hidden from public website'}
                </p>
              </div>
              <Switch checked={isActive} onCheckedChange={setIsActive} />
            </div>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingCategory
                  ? 'Save Changes'
                  : 'Create Category'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Category Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Category</DialogTitle>
            <DialogDescription>
              {deleteTarget?.productCount > 0 ? (
                <span className="text-red-600 font-semibold">
                  &ldquo;{deleteTarget.name}&rdquo; currently has {deleteTarget.productCount}{' '}
                  assigned product(s). You must reassign or delete those products first before
                  deleting this category.
                </span>
              ) : (
                <span>
                  Are you sure you want to permanently delete{' '}
                  <strong>&ldquo;{deleteTarget?.name}&rdquo;</strong>? This action cannot be
                  undone.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            {(!deleteTarget || deleteTarget.productCount === 0) && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Category'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
