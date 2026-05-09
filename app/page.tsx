export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-6">
          欢迎来到我的网站！
        </h1>
        
        <p className="text-xl text-center text-gray-600 mb-8">
          这是用 React + Next.js 构建的
        </p>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-blue-600">React</h3>
            <p className="text-gray-500 mt-2">用于构建用户界面</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-green-600">Next.js</h3>
            <p className="text-gray-500 mt-2">React 的全栈框架</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-semibold text-purple-600">Vercel</h3>
            <p className="text-gray-500 mt-2">一键部署平台</p>
          </div>
        </div>
      </div>
    </div>
  )
}