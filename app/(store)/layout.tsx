import Providers from '@/theme/providers'
import StorefrontLayout from '@/theme/layouts/StorefrontLayout'

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <StorefrontLayout>{children}</StorefrontLayout>
    </Providers>
  )
}
