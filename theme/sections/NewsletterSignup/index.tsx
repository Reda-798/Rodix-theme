'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/theme/components/ui/Button';
import EditableText from '@/theme/components/editor/inline/EditableText';

const schema = z.object({
  email: z.string().email("Email invalide")
});

type NewsletterFormValues = z.infer<typeof schema>;

interface NewsletterSignupProps {
  id?: string;
  settings?: any;
}

export default function NewsletterSignup({ id = 'newsletter', settings }: NewsletterSignupProps) {
  const [submitted, setSubmitted] = useState(false);
  const padding = settings?.padding || { top: 80, right: 16, bottom: 80, left: 16 };
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NewsletterFormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data: NewsletterFormValues) => {
    // Stub API call
    await new Promise(resolve => setTimeout(resolve, 500));
    setSubmitted(true);
  };

  const title = settings?.title || 'Restez Informé';
  const subtitle = settings?.subtitle || 'Recevez nos offres exclusives et nos conseils beauté naturelle';
  const inputPlaceholder = settings?.inputPlaceholder || 'Votre adresse email';
  const buttonText = settings?.buttonText || "S'abonner →";

  return (
    <section 
      id={id}
      className="bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden"
      style={{
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`
      }}
    >
      <div 
        className="max-w-lg mx-auto text-center relative flex flex-col items-center"
        style={{ gap: `${settings?.gap ?? 32}px` }}
      >
        <div className="mb-8">
          <EditableText
            as="h2"
            sectionId={id}
            settingKey="title"
            initialValue={title}
            className="font-heading text-3xl mb-2 text-[var(--color-text-primary)]"
          />
          <EditableText
            as="p"
            sectionId={id}
            settingKey="subtitle"
            initialValue={subtitle}
            className="text-muted text-[var(--color-text-muted)] mt-2"
          />
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form 
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit(onSubmit)} 
              className="flex flex-col gap-2 mx-auto w-full max-w-md relative"
            >
              <div className="flex flex-col sm:flex-row gap-4 w-full items-start">
                <div className="flex-grow flex flex-col items-start w-full relative">
                  <input 
                    type="email" 
                    placeholder={inputPlaceholder}
                    {...register('email')}
                    className="w-full border border-[var(--color-border)] rounded-[var(--radius)] h-12 px-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-black bg-white/10"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-xs mt-1 absolute -bottom-5 left-1 font-medium">
                      {errors.email.message}
                    </span>
                  )}
                </div>
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="h-12 w-full sm:w-auto px-8 whitespace-nowrap mt-4 sm:mt-0"
                  disabled={isSubmitting}
                >
                  <EditableText
                    as="span"
                    sectionId={id}
                    settingKey="buttonText"
                    initialValue={isSubmitting ? "En cours..." : buttonText}
                  />
                </Button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-green-50 text-green-800 p-4 rounded-[var(--radius)] border border-green-200 inline-flex flex-col items-center justify-center w-full max-w-md mx-auto"
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ delay: 0.2, type: "spring" }}
                className="text-3xl mb-2"
              >
                🌿
              </motion.div>
              <p className="text-lg font-medium">Merci ! Vous êtes inscrit(e)</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
