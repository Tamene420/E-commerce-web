import React from 'react'
import { useParams, Link } from 'react-router-dom'
import AnimatedCheck from '../components/AnimatedCheck'
import toast from 'react-hot-toast'

export default function OrderConfirmation(){
  const { orderId } = useParams()
  const [open, setOpen] = React.useState(true)

  React.useEffect(()=>{
    toast.success('Receipt emailed (simulated)')
  },[])
  return (
    <div className="max-w-xl mx-auto text-center space-y-4">
      <AnimatedCheck />
      <h1 className="text-2xl font-bold">Order Confirmed</h1>
      <p className="opacity-80">Thanks! Your order <span className="font-semibold">#{orderId}</span> is on its way.</p>
      <div className="rounded-lg border p-4">
        <div className="text-sm">A receipt has been emailed (simulated).</div>
        <div className="text-sm">Tracking Number: <span className="font-mono">TRK-{orderId}</span></div>
      </div>
      <button onClick={()=>setOpen(true)} className="rounded-md border px-4 py-2">View Receipt</button>
      <Link to="/" className="inline-block rounded-md bg-sky-600 text-white px-4 py-2">Continue Shopping</Link>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <div className="bg-white dark:bg-neutral-900 max-w-md w-full rounded-2xl p-6 text-left">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Email Receipt</h3>
              <button onClick={()=>setOpen(false)} className="rounded-md border px-2 py-1">Close</button>
            </div>
            <div className="text-sm space-y-2">
              <div>Order ID: <span className="font-mono">{orderId}</span></div>
              <div>Tracking: <span className="font-mono">TRK-{orderId}</span></div>
              <div className="opacity-80">This is a simulated receipt. No real payment was processed.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
