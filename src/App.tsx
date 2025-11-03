import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="container mx-auto max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>AI Destekli Form Yardımcısı</CardTitle>
            <CardDescription>
              Form bileşenlerini buraya ekleyebilirsiniz
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Proje hazır! Şimdi formlarınızı oluşturabilirsiniz.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
