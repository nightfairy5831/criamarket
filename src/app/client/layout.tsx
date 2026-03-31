import ClientSidebar from '@/components/ClientSidebar'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 font-poppins">
      <ClientSidebar />
      <main className="flex-1 min-w-0 pt-14 md:pt-0">
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
