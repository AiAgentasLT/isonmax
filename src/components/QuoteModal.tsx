import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { sendEmail, type EmailData } from '@/lib/email';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export default function QuoteModal({ isOpen, onClose, productName }: QuoteModalProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: productName ? `Domina produktas: ${productName}\n\n` : '',
    phone: ''
  });
  const [files, setFiles] = useState<FileList | null>(null);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToPrivacy) {
      alert(t('forms.required'));
      return;
    }
    
    setIsSubmitting(true);

    try {
      let messageWithFiles = formData.message;
      if (files && files.length > 0) {
        messageWithFiles += '\n\nPridėti failai:\n';
        Array.from(files).forEach(file => {
          messageWithFiles += `- ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)\n`;
        });
      }
      
      const emailData: EmailData = {
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        message: messageWithFiles,
        subject: productName ? `ISON LT užklausa - ${productName}` : 'ISON LT užklausa iš svetainės'
      };

      await sendEmail(emailData);
      
      // Show success message
      alert(t('forms.success'));
      
      // Reset form and close modal
      setFormData({ name: '', company: '', email: '', message: '', phone: '' });
      setFiles(null);
      setAgreedToPrivacy(false);
      onClose();
    } catch (error) {
      alert(t('forms.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles) {
      // Check file size (25MB limit)
      const totalSize = Array.from(selectedFiles).reduce((sum, file) => sum + file.size, 0);
      if (totalSize > 25 * 1024 * 1024) {
        alert(t('forms.fileSizeError'));
        return;
      }
      
      // Check file types
      const allowedTypes = ['.step', '.stp', '.dxf', '.dwg', '.pdf'];
      const invalidFiles = Array.from(selectedFiles).filter(file => {
        const extension = '.' + file.name.split('.').pop()?.toLowerCase();
        return !allowedTypes.includes(extension);
      });
      
      if (invalidFiles.length > 0) {
        alert(t('forms.fileTypeError'));
        return;
      }
      
      setFiles(selectedFiles);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl card-premium p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{t('cta.getQuote')}</h2>
          <button
            onClick={onClose}
            className="p-1 text-white/70 hover:text-white focus-ring rounded touch-target"
            aria-label={t('forms.close')}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-white/90 mb-6">
          {t('contact.quoteModalDescription')}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={`${t('contact.name')} *`}
              required
              className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
            />

            <Input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder={t('contact.company')}
              className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={`${t('contact.email')} *`}
              required
              className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
            />
            
            <Input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Telefonas"
              className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
            />
          </div>

          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder={`${t('contact.message')} *`}
            rows={4}
            required
            className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
          />

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              {t('contact.files')}
            </label>
            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-white/30 transition-colors">
              <input
                type="file"
                multiple
                accept=".step,.stp,.dxf,.dwg,.pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 text-white/60 mx-auto mb-2" />
                <p className="text-white/90 mb-1">{t('contact.filesHint')}</p>
                <p className="text-white/60 text-sm">{t('contact.filesSupported')}</p>
              </label>
            </div>
            
            {files && files.length > 0 && (
              <div className="mt-3 space-y-2">
                {Array.from(files).map((file, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-white/90">
                    <FileText className="h-4 w-4 text-sky-400" />
                    <span>{file.name}</span>
                    <span className="text-white/60">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Privacy Agreement */}
          <div className="flex items-start space-x-2">
            <Checkbox
              id="privacy"
              checked={agreedToPrivacy}
              onCheckedChange={(checked) => setAgreedToPrivacy(checked === true)}
              className="mt-1"
            />
            <label htmlFor="privacy" className="text-sm text-white/90 leading-relaxed">
              {t('contact.privacy')}{' '}
              <a href="/privatumo-politika" target="_blank" className="text-sky-400 hover:underline">
                {t('contact.privacyLink')}
              </a>
            </label>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="btn-outline rounded-2xl"
            >
              {t('forms.cancel')}
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !agreedToPrivacy}
              className="btn-primary rounded-2xl"
            >
              {isSubmitting ? t('contact.sending') : t('contact.send')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}