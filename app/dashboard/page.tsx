import Link from "next/link";

export default function Page() {
  return (
  <div>
    <p>Dashboard Page</p>  
    <div className="flex flex-col gap-2 p-2">
      <Link href="/dashboard/customers">Customers</Link>
    <Link href="/dashboard/invoices">Invoices</Link>
    </div>
  </div>
  );
}