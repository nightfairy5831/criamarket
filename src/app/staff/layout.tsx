import StaffSidebar from '@/components/StaffSidebar'

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 font-poppins">
      <StaffSidebar />
      <main className="flex-1 min-w-0 pt-14 md:pt-0">
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
