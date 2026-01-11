import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Music2, Mail, Phone, MapPin, Clock, Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { sendEmail, type EmailData } from '@/lib/email';
import SEOHead from '@/components/SEOHead';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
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
        messageWithFiles += '\n\n' + t('contact.attachedFiles') + '\n';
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
        subject: t('contact.formSubject')
      };

      await sendEmail(emailData);
      
      alert(t('forms.successContact'));
      setFormData({ name: '', company: '', email: '', phone: '', message: '' });
      setFiles(null);
      setAgreedToPrivacy(false);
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

  return (
    <>
      <SEOHead
        title={t('nav.contact')}
        description="Susisiekite su ISON LT dėl metalo gamybos projektų. El. paštas, telefonas, adresas Mažeikiuose. Greitas atsakymas per 24 val."
      />
      <div
        className="relative min-h-screen bg-black"
        style={{
          backgroundImage: 'url("/images/honeycomb copy.png")',
          backgroundRepeat: 'repeat',
          backgroundPosition: '0 0',
          backgroundAttachment: 'scroll',
          backgroundSize: '400px 350px'
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-24">
      <div className="text-center mb-12">
        <img
          src="https://qaijzxrvdpdzjvdkxkbk.supabase.co/storage/v1/object/public/logo/isonlogomain.png"
          alt="ISON LT"
          className="h-28 sm:h-32 md:h-40 lg:h-48 mx-auto mb-8 opacity-95"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = '<h1 class="text-4xl font-bold text-white">ISON LT</h1>';
            }
          }}
        />
        <h1 className="font-bold text-white mb-4 tracking-tight">
          {t('nav.contact')}
        </h1>
        <p className="text-white/90">
          {t('contact.subtitle')}
        </p>
      </div>
      
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Info */}
        <Card className="card-premium p-8">
          <h2 className="text-xl font-semibold text-white mb-6">{t('contact.contactInfo')}</h2>
          
          <div className="space-y-6 mb-8">
            <a
              href="mailto:info@ison.lt"
              className="flex items-center gap-4 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded group touch-target"
            >
              <Mail className="h-6 w-6 text-sky-400" />
              <div>
                <div className="font-medium group-hover:text-sky-400">info@ison.lt</div>
                <div className="text-sm text-white/70">{t('contact.email')}</div>
              </div>
            </a>
            
            <a 
              href="tel:+37064041452" 
              className="flex items-center gap-4 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded group touch-target"
            >
              <Phone className="h-6 w-6 text-sky-400" />
              <div>
                <div className="font-medium group-hover:text-sky-400">+370 640 41452</div>
                <div className="text-sm text-white/70">{t('contact.phone')}</div>
              </div>
            </a>
            
            <a
              href="https://maps.google.com/?q=Liepų+al.+7,+Mažeikiai,+Lithuania"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-white/90 hover:text-sky-400 transition-colors focus-ring rounded group touch-target"
            >
              <MapPin className="h-6 w-6 text-sky-400" />
              <div>
                <div className="font-medium group-hover:text-sky-400">Liepų al. 7, Mažeikiai</div>
                <div className="text-sm text-white/70">Lithuania</div>
              </div>
            </a>
            
            <div className="flex items-center gap-4 text-white/90">
              <Clock className="h-6 w-6 text-sky-400" />
              <div>
                <div className="font-medium">{t('contact.workingHours')}</div>
                <div className="text-sm text-white/70">{t('contact.workingTime')}</div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">{t('contact.followUs')}</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=100086683332928"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#1877F2] hover:scale-110 transition-transform focus-ring rounded touch-target"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/ison.lt/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#E4405F] hover:scale-110 transition-transform focus-ring rounded touch-target"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://www.tiktok.com/@ison.lt?lang=lt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-[#FE2C55] hover:scale-110 transition-transform focus-ring rounded relative touch-target"
              >
                <Music2 className="h-6 w-6" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#25F4EE] rounded-full"></div>
              </a>
            </div>
          </div>
        </Card>
        
        {/* Contact Form */}
        <Card className="card-premium p-8">
          <h2 className="text-xl font-semibold text-white mb-6">{t('contact.title')}</h2>
          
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
                placeholder={t('contact.phone')}
                className="bg-zinc-800/50 border-white/20 text-white placeholder:text-white/60 focus-ring"
              />
            </div>

            <Textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={`${t('contact.message')} *`}
              rows={5}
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
                  id="file-upload-contact"
                />
                <label htmlFor="file-upload-contact" className="cursor-pointer">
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
                id="privacy-contact"
                checked={agreedToPrivacy}
                onCheckedChange={(checked) => setAgreedToPrivacy(checked === true)}
                className="mt-1"
              />
              <label htmlFor="privacy-contact" className="text-sm text-white/90 leading-relaxed">
                {t('contact.privacy')}{' '}
                <a href="/privatumo-politika" target="_blank" className="text-sky-400 hover:underline">
                  {t('contact.privacyLink')}
                </a>
              </label>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !agreedToPrivacy}
              className="w-full btn-primary rounded-2xl py-3 hover-lift"
            >
              {isSubmitting ? t('contact.sending') : t('contact.send')}
            </Button>
          </form>
        </Card>
      </div>
        </div>
      </div>
    </>
  );
}