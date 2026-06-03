import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐爪宠物洗护店",
  description: "为猫狗提供基础洗浴、精致修剪、皮毛护理和幼宠适应洗护的宠物门店。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
