<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
type Site = { id: string; name: string; address: string; status: string; deviceCount: number };
const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
const site = ref<Site | null>(null);
const apiStatus = ref<'checking' | 'online' | 'offline'>('checking');
const now = computed(() => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'full', timeStyle: 'short' }).format(new Date()));
onMounted(async () => {
  try {
    const [health, sites] = await Promise.all([
      fetch(`${apiBase}/health`).then(r => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch(`${apiBase}/sites`).then(r => { if (!r.ok) throw new Error(); return r.json(); }),
    ]);
    apiStatus.value = health.status === 'ok' ? 'online' : 'offline';
    site.value = sites[0] ?? null;
  } catch { apiStatus.value = 'offline'; }
});
</script>
<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">I1</div><div><strong>I1 SMART</strong><small>SMART HOME PLATFORM</small></div></div>
      <div class="nav-label">TỔNG QUAN</div>
      <a class="nav active">▦ <span>Tổng quan</span></a><a class="nav">⌂ <span>Công trình</span></a><a class="nav">◈ <span>Thiết bị</span></a><a class="nav">⌘ <span>Tự động hóa</span></a><a class="nav">▤ <span>Năng lượng</span></a><a class="nav">♧ <span>An ninh</span></a>
      <div class="nav-label lower">HỆ THỐNG</div>
      <a class="nav">⚙ <span>Cài đặt</span></a><div class="sidebar-foot">I1 Smart · Phiên bản 0.1.0</div>
    </aside>
    <main class="main">
      <header class="topbar"><div class="crumb">I1 Smart <span>/</span> Tổng quan</div><div class="top-actions"><span class="status" :class="apiStatus"><i></i>{{ apiStatus === 'online' ? 'API trực tuyến' : apiStatus === 'offline' ? 'Mất kết nối API' : 'Đang kết nối' }}</span><div class="avatar">I1</div></div></header>
      <section class="content">
        <div class="welcome"><div><div class="eyebrow">TRUNG TÂM ĐIỀU KHIỂN</div><h1>Xin chào!</h1><p>Đây là không gian quản lý hệ thống nhà thông minh của bạn.</p></div><div class="date">{{ now }}</div></div>
        <div class="site-head"><div><h2>Công trình của tôi</h2><p>Theo dõi trạng thái thiết bị và hoạt động hệ thống.</p></div><button class="primary" disabled>＋ Thêm công trình</button></div>
        <div class="cards">
          <article class="metric"><div class="metric-top"><span>Tổng công trình</span><b class="metric-icon blue">⌂</b></div><strong>01</strong><small>Đang quản lý</small></article>
          <article class="metric"><div class="metric-top"><span>Thiết bị</span><b class="metric-icon purple">◈</b></div><strong>{{ site?.deviceCount ?? '—' }}</strong><small>Thiết bị đăng ký mẫu</small></article>
          <article class="metric"><div class="metric-top"><span>Gateway trực tuyến</span><b class="metric-icon green">⌁</b></div><strong>—</strong><small>Chưa ghép Gateway thật</small></article>
          <article class="metric"><div class="metric-top"><span>Cảnh báo</span><b class="metric-icon orange">♧</b></div><strong>0</strong><small>Chưa có cảnh báo</small></article>
        </div>
        <div class="section-title"><h2>Danh sách công trình</h2><span>1 công trình mẫu</span></div>
        <article class="site-card"><div class="site-symbol">⌂</div><div class="site-info"><h3>{{ site?.name ?? 'Đang tải công trình…' }}</h3><p>{{ site?.address ?? '—' }}</p><div class="site-meta"><span class="online-dot"></span> Dữ liệu demo · Chưa kết nối phần cứng</div></div><button class="outline" disabled>Chi tiết</button></article>
        <div class="notice"><b>Giai đoạn Foundation</b><span>Giao diện và API khởi tạo đã sẵn sàng. Các module đăng nhập, dữ liệu PostgreSQL, quản lý thiết bị và Gateway sẽ được triển khai ở các bước tiếp theo.</span></div>
        <footer>© 2026 I1 Smart · Smart Living. Smart Building. Smart Control.</footer>
      </section>
    </main>
  </div>
</template>
