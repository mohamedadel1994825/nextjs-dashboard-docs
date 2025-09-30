'use client';
import { Button } from "@/app/ui/button";
import { useRouter } from "next/navigation";
export default function Page() {
                const router = useRouter();
  return (  
    <div>    
  <p>Customers Page</p>
  <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
  </div>
  );
}