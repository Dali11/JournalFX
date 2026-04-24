import Header from "@/components/Header"

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <main className="min-h-screen text-gray">
        <Header />

        {children}
    </main>
    )
}

export default layout