import { getHelloPayload } from '@/lib/services/helloService';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const data = getHelloPayload();

  return (
    <main>
      <h1>🚀 Next.js 全栈应用（pnpm）</h1>
      <p>这是一个前后端一体的 Next.js 项目示例。</p>
      <ul>
        <li>前端页面：App Router (`app/page.js`)</li>
        <li>后端服务：Route Handler (`app/api/hello/route.js`)</li>
        <li>服务层：`lib/services/helloService.js`</li>
      </ul>
      <p>你可以直接访问接口：</p>
      <ul>
        <li><code>/api/hello</code></li>
        <li><code>/api/health</code></li>
      </ul>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
