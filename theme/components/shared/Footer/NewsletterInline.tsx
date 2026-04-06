import EditableText from '@/theme/components/editor/inline/EditableText'

interface NewsletterInlineProps {
  sectionId?: string;
  settings?: any;
}

export default function NewsletterInline({ sectionId, settings }: NewsletterInlineProps) {
  const buttonText = settings?.subscribeButtonText || "S'inscrire"

  return (
    <form className="flex mt-2" onSubmit={(e) => e.preventDefault()}>
      <input 
        type="email" 
        placeholder="Votre email" 
        className="bg-transparent border border-[var(--color-border)] px-4 py-2 flex-1 rounded-l-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-text-primary)] transition-colors text-sm" 
        required 
      />
      <button 
        type="submit" 
        className="bg-[var(--color-primary)] text-[var(--color-surface)] px-4 py-2 rounded-r-sm hover:opacity-90 transition-opacity font-medium text-sm"
      >
        <EditableText
          as="span"
          sectionId={sectionId}
          settingKey="subscribeButtonText"
          initialValue={buttonText}
        />
      </button>
    </form>
  )
}
