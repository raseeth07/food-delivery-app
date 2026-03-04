import prisma from '@/lib/prisma'

async function getStats() {
    const userCount = await prisma.user.count()
    const orderCount = await prisma.order.count()
    const productCount = await prisma.product.count()
    const revenue = await prisma.order.aggregate({
        _sum: {
            totalAmount: true
        },
        where: {
            status: 'DELIVERED', // Only count delivered orders
            paymentStatus: 'paid'
        }
    })

    return {
        userCount,
        orderCount,
        productCount,
        revenue: revenue._sum.totalAmount || 0
    }
}

export default async function Dashboard() {
    const stats = await getStats()

    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
                <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700">
                        <h3 className="text-slate-400 text-sm font-medium uppercase">Total Users</h3>
                        <p className="text-3xl font-bold mt-2 text-blue-400">{stats.userCount}</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700">
                        <h3 className="text-slate-400 text-sm font-medium uppercase">Total Orders</h3>
                        <p className="text-3xl font-bold mt-2 text-purple-400">{stats.orderCount}</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700">
                        <h3 className="text-slate-400 text-sm font-medium uppercase">Products</h3>
                        <p className="text-3xl font-bold mt-2 text-green-400">{stats.productCount}</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700">
                        <h3 className="text-slate-400 text-sm font-medium uppercase">Revenue</h3>
                        <p className="text-3xl font-bold mt-2 text-yellow-400">${stats.revenue.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </main>
    )
}
