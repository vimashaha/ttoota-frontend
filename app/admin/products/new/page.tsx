"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function CreateProductPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  async function createProduct() {
    const { error } = await supabase.from("products").insert([
      { name, price: Number(price) },
    ]);

    if (error) {
      alert("错误：" + error.message);
    } else {
      alert("创建成功！");
      window.location.href = "/admin/products";
    }
  }

  return (
    <Card className="p-10 max-w-xl space-y-6">
      <h1 className="text-3xl font-bold">新建产品</h1>

      <div className="space-y-4">
        <Input
          placeholder="产品名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="价格"
          value={price}
          type="number"
          onChange={(e) => setPrice(e.target.value)}
        />

        <Button onClick={createProduct}>保存</Button>
      </div>
    </Card>
  );
}