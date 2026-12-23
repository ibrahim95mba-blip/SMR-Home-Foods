import React, { useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminStoriesProps {
  isAdmin?: boolean;
  onUploaded?: () => void;
}

export const DirectGalleryStoryUpload: React.FC<AdminStoriesProps> = ({
  isAdmin = false,
  onUploaded,
}) => {
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [shopName, setShopName] = useState('Lala Hotel Spl');
  const [comboTitle, setComboTitle] = useState('');
  const [comboPrice, setComboPrice] = useState('');
  const [caption, setCaption] = useState('');
  const [uploading, setUploading] = useState(false);

  if (!isAdmin) return null;

  // 1. பட்டனைத் தொட்டதும் நேரடியாக Gallery திறக்கும்
  const handleOpenGallery = () => {
    galleryInputRef.current?.click();
  };

  // 2. Gallery-யில் போட்டோ தேர்ந்தெடுத்தவுடன் Preview காட்டும்
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  // 3. Supabase Storage + Database-ல் 24h Story-ஆக சேமித்தல்
  const handlePublishStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    try {
      setUploading(true);
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `story_${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('story-images')
        .upload(fileName, file, { upsert: false });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('story-images')
        .getPublicUrl(fileName);

      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      const { error: insertError } = await supabase.from('stories').insert([
        {
          image_url: publicUrlData.publicUrl,
          shop_name: shopName,
          combo_title: comboTitle || 'Special Combo',
          combo_price: comboPrice ? Number(comboPrice) : null,
          caption,
          expires_at: expiresAt,
        },
      ]);

      if (insertError) throw insertError;

      // Reset
      setFile(null);
      setPreviewUrl(null);
      setComboTitle('');
      setComboPrice('');
      setCaption('');
      if (galleryInputRef.current) galleryInputRef.current.value = '';

      onUploaded?.();
      alert('ஸ்டோரி 24 மணி நேரத்திற்குப் பதிவேற்றப்பட்டது!');
    } catch (err) {
      console.error(err);
      alert('ஸ்டோரி அப்லோட் செய்வதில் சிக்கல் வந்துள்ளது.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      {/* Hidden Gallery Input */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* + Add Story Button */}
      <button
        type="button"
        onClick={handleOpenGallery}
        className="flex flex-col items-center flex-shrink-0 space-y-1"
      >
        <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-dashed border-yellow-400 flex items-center justify-center text-yellow-400 hover:bg-zinc-800 transition">
          <Plus className="w-6 h-6" />
        </div>
        <span className="text-xs text-yellow-400 font-medium">Add Story</span>
      </button>

      {/* Gallery போட்டோ தேர்ந்தெடுத்தவுடன் வரும் Publish Modal */}
      {previewUrl && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <form
            onSubmit={handlePublishStory}
            className="bg-zinc-900 border border-yellow-400/40 rounded-2xl p-4 w-full max-w-sm space-y-3"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-yellow-400 font-bold text-sm">Story Preview (24h)</h3>
              <button
                type="button"
                onClick={() => {
                  setPreviewUrl(null);
                  setFile(null);
                }}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={previewUrl}
              alt="Selected story"
              className="w-full h-56 object-cover rounded-xl border border-zinc-800"
            />

            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="கடை பெயர்"
              className="w-full bg-zinc-800 text-white text-sm rounded-lg p-2.5 border border-zinc-700"
              required
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={comboTitle}
                onChange={(e) => setComboTitle(e.target.value)}
                placeholder="காம்போ பெயர்"
                className="bg-zinc-800 text-white text-sm rounded-lg p-2.5 border border-zinc-700"
                required
              />
              <input
                type="number"
                value={comboPrice}
                onChange={(e) => setComboPrice(e.target.value)}
                placeholder="விலை ₹"
                className="bg-zinc-800 text-white text-sm rounded-lg p-2.5 border border-zinc-700"
                required
              />
            </div>

            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="குறிப்பு / Caption"
              className="w-full bg-zinc-800 text-white text-sm rounded-lg p-2.5 border border-zinc-700"
            />

            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-yellow-400 text-black font-bold py-2.5 rounded-xl hover:bg-yellow-300 disabled:opacity-50"
            >
              {uploading ? 'அப்லோட் ஆகிறது...' : 'Publish 24h Story'}
            </button>
          </form>
        </div>
      )}
    </>
  );
};
