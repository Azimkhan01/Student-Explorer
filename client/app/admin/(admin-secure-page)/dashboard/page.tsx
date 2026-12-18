import AdminDashboard from '@/components/admin/dashboard/AdminDashboard'
import Link from 'next/link'
function page() {
  return (
    <Link href={'/admin/dashboard/notes'} >Notes </Link>
  )
}

export default page