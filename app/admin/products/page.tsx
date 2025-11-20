import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { supabase } from "@/utils/supabase"

export default function NewProductPage() {
  return (
    <div className="flex w-full justify-center py-10">
      <Card className="w-full max-w-2xl shadow-md border border-gray-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-bold tracking-tight">
            🆕 新建产品
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* 名称 */}
          <div className="space-y-2">
            <Label className="font-medium text-gray-700">产品名称</Label>
            <Input placeholder="请输入产品名称" className="bg-white"/>
          </div>

          {/* 价格 */}
          <div className="space-y-2">
            <Label className="font-medium text-gray-700">价格</Label>
            <Input placeholder="请输入价格" type="number" className="bg-white"/>
          </div>

          {/* 提交按钮 */}
          <div className="pt-4">
            <Button className="w-full text-white bg-black hover:bg-gray-800">
              保存产品
            </Button>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}