import React, { useEffect, useState } from 'react';
import { Upload, Save, RotateCcw, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { publicService } from '@/services/publicService';
import { adminService } from '@/services/adminService';
import { DEFAULT_HERO_BANNER } from '@/utils/constants';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function AdminBannerPage() {
  const [currentBannerUrl, setCurrentBannerUrl] = useState(DEFAULT_HERO_BANNER);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    let cancelled = false;

    async function loadBanner() {
      setLoading(true);
      try {
        const res = await publicService.getBanner();
        if (!cancelled && res?.banner) {
          setCurrentBannerUrl(res.banner.image?.url || DEFAULT_HERO_BANNER);
          setUpdatedAt(res.banner.updatedAt || null);
        }
      } catch {
        if (!cancelled) {
          setCurrentBannerUrl(DEFAULT_HERO_BANNER);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBanner();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setFeedback({
        type: 'error',
        message: 'Invalid file format. Please upload a JPG, PNG or WEBP image.',
      });
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setFeedback({
        type: 'error',
        message: 'File size exceeds 5 MB. Please upload an image under 5 MB.',
      });
      return;
    }

    setFeedback({ type: '', message: '' });
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleDiscardPreview = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl('');
  };

  const handleSaveBanner = async () => {
    if (!selectedFile) return;

    setSaving(true);
    setFeedback({ type: '', message: '' });
    try {
      const uploadRes = await adminService.uploadImages([selectedFile], 'banners');
      const uploadedImage = uploadRes.image;

      const updateRes = await adminService.updateBanner({ image: uploadedImage });
      setCurrentBannerUrl(updateRes.banner?.image?.url || uploadedImage.url);
      setUpdatedAt(updateRes.banner?.updatedAt || new Date().toISOString());

      handleDiscardPreview();
      setFeedback({
        type: 'success',
        message: 'Homepage hero banner updated! Your new banner is now live on the website.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err.response?.data?.message || 'Failed to update homepage banner. Please try again.',
      });
    } finally {
      setSaving(false);
    }
  };

  const displayedImage = previewUrl || currentBannerUrl;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
          Homepage Hero Banner
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Upload or replace the main hero banner photograph displayed at the top of the MK
          Textiles homepage.
        </p>
      </div>

      {feedback.message && (
        <div
          key={feedback.message}
          className={`animate-toast-in flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold ${
            feedback.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Live Preview Card */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle>
              {previewUrl ? 'New Banner Preview (Unsaved)' : 'Current Active Homepage Banner'}
            </CardTitle>
            <CardDescription>
              {updatedAt
                ? `Last updated on ${new Date(updatedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}`
                : 'Showing initial website banner'}
            </CardDescription>
          </div>

          {previewUrl && (
            <span className="inline-flex items-center rounded-full bg-brand-orange-light px-3 py-1 text-xs font-bold text-brand-orange">
              Previewing New Upload
            </span>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          {loading ? (
            <Skeleton className="h-72 w-full rounded-2xl" />
          ) : (
            /* Realistic Split-Layout Homepage Hero Preview showing preserved static text */
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F7F9] min-h-[280px] sm:min-h-[340px] flex flex-col sm:flex-row sm:items-center">
              <div className="hidden sm:block absolute inset-y-0 right-0 w-[64%]">
                <img
                  key={displayedImage}
                  src={displayedImage}
                  alt="Homepage Hero Banner Preview"
                  className="animate-image-crossfade h-full w-full object-cover object-right"
                />
                <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#F7F7F9] via-[#F7F7F9]/80 to-transparent" />
              </div>

              <div className="relative z-10 p-5 sm:p-10 max-w-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-navy">
                  Textile Manufacturer &amp; Wholesale Supplier
                </p>
                <h3 className="mt-2 text-xl sm:text-3xl font-extrabold leading-tight text-brand-navy">
                  Quality Apparel.
                  <span className="block text-brand-magenta">Crafted for Every Need.</span>
                </h3>
                <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-brand-navy/80 leading-relaxed">
                  Manufacturing and supplying polo t-shirts, round neck t-shirts, sportswear,
                  school uniforms and tracksuits for schools, teams, businesses and institutions.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5 pointer-events-none">
                  <span className="rounded-lg bg-brand-magenta px-3.5 py-2 text-xs font-bold text-white">
                    Explore Products →
                  </span>
                  <span className="rounded-lg border border-brand-navy/25 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy">
                    Request a Quote
                  </span>
                </div>
              </div>

              {/* Mobile Banner Image Preview */}
              <div className="sm:hidden px-5 pb-5">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
                  <img
                    key={`mob-${displayedImage}`}
                    src={displayedImage}
                    alt="Mobile Homepage Hero Banner Preview"
                    className="animate-image-crossfade aspect-[16/10] w-full object-cover object-[88%_center]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Note confirming text is preserved */}
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-brand-surface p-4 text-xs text-slate-600">
            <Info className="h-4 w-4 text-brand-navy shrink-0 mt-0.5" />
            <p>
              <strong>Tip:</strong> Use a wide landscape photograph (16:9 ratio, such as{' '}
              <code>1920 × 1080 px</code>) with apparel subjects positioned toward the right side.
              The homepage heading, description and buttons above are preserved automatically.
            </p>
          </div>

          {/* Upload & Save Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy shadow-2xs transition-colors hover:bg-brand-surface">
                <Upload className="h-4 w-4 text-brand-magenta" />
                <span>{previewUrl ? 'Choose Different Image' : 'Upload New Banner Image'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {previewUrl && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleDiscardPreview}
                  disabled={saving}
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Discard Preview</span>
                </Button>
              )}
            </div>

            <Button
              type="button"
              size="lg"
              disabled={!selectedFile || saving}
              onClick={handleSaveBanner}
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Uploading & Saving...' : 'Save Changes'}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
