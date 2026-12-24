import { createRoot } from 'react-dom/client';
import '@vlb/brand/tokens.css';
import logoDark from '@vlb/brand/assets/vlb-logo-dark.svg';
import logo from '@vlb/brand/assets/vlb-logo.svg';
import icon from '@vlb/brand/assets/vlb-icon.svg';
import './style.css';

const products = [
  { code: 'NovaStack', type:'开发与交付', heading:'从代码到运行。', description:'面向工程团队的构建、发布与运维工作台。', demo:'https://demo.vlb.cn/#novastack', site:null, mark:'N', details:['CI 流水线','Release Hub','基础设施'] },
  { code: 'Xfer', type:'传输与分发', heading:'让产物可靠流动。', description:'面向镜像与制品的同步工具，连接不同仓库与环境。', demo:'https://demo.vlb.cn/#xfer', site:'https://xfer.vlb.cn', mark:'X', details:['OCI 镜像','路由同步','任务与重试'] },
  { code: 'AISTD', type:'工程与设计', heading:'让 AI 开发有标准。', description:'将工程规范与视觉规范带入项目初始化及持续开发。', demo:'https://demo.vlb.cn/#aistd', site:'https://aistd.vlb.cn', mark:'A', details:['CLI','工程规范','视觉规范'] }
] as const;
const services = [
  {name:'Identity', domain:'auth.vlb.cn', text:'统一身份认证', href:'https://auth.vlb.cn'},
  {name:'Demo', domain:'demo.vlb.cn', text:'公开产品体验', href:'https://demo.vlb.cn'},
  {name:'Registry', domain:'hub.vlb.cn', text:'镜像与产物入口', href:'https://hub.vlb.cn'},
] as const;
function App(){
 return <><header className="header"><div className="container nav"><a href="/" aria-label="VLB 首页"><img src={logoDark} width="142" alt="VLB"/></a><nav aria-label="主导航"><a href="#products">产品</a><a href="#services">基础设施</a><a href="#about">关于</a></nav><a className="nav-cta" href="https://demo.vlb.cn">体验产品 <span aria-hidden="true">↗</span></a></div></header>
 <main><section className="hero"><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow"><span className="brand-dot"/> VLB · TECH ECOSYSTEM</p><h1>构建所需。<br/>连接一切<span className="accent">。</span></h1><p className="intro">让开发、交付与运行更简单。VLB 将独立的技术产品和共享的基础设施连接在一起，为个人开发者与工程团队提供轻量、可持续的工具。</p><div className="actions"><a className="button primary" href="#products">探索产品 <span aria-hidden="true">→</span></a><a className="button secondary" href="https://demo.vlb.cn">打开 Demo <span aria-hidden="true">↗</span></a></div></div>
 <div className="system-panel" aria-label="VLB 产品与公共能力关系图"><div className="panel-title"><span>VLB / ECOSYSTEM</span><span>架构示意</span></div><div className="system-main"><img src={icon} alt="" width="48" height="48"/><div><strong>VLB</strong><small>共享品牌与基础设施</small></div></div><div className="branch" aria-hidden="true"/><div className="system-products">{products.map(p=><a href={p.demo} key={p.code}><span className="mono">{p.mark}</span><strong>{p.code}</strong><small>{p.type}</small></a>)}</div><div className="system-services"><span>Identity</span><span>Registry</span><span>Demo</span></div><p className="panel-caption">独立产品 · 共享服务 · 独立发布</p></div></div></section>
 <section className="container section" id="products"><div className="section-heading"><div><p className="eyebrow">PRODUCTS</p><h2>产品生态</h2></div><p>各司其职，组合使用。</p></div><div className="product-list">{products.map(p=><article className="product-row" key={p.code}><div className="product-ident"><div className="product-mark">{p.mark}</div><div><h3>{p.code}</h3><p>{p.type}</p></div></div><div className="product-detail"><h4>{p.heading}</h4><p>{p.description}</p><div className="tags">{p.details.map(d=><span key={d}>{d}</span>)}</div></div><div className="product-links"><a className="button outline" href={p.demo}>查看演示 ↗</a>{p.site&&<a className="textlink" href={p.site}>产品官网 ↗</a>}</div></article>)}</div></section>
 <section className="services" id="services"><div className="container section"><div className="section-heading"><div><p className="eyebrow">FOUNDATION</p><h2>共享基础设施</h2></div><p>让产品专注于自身能力。</p></div><div className="service-grid">{services.map(s=><a className="service" href={s.href} key={s.name}><div><span className="service-dot"/><span className="service-domain">{s.domain}</span></div><h3>{s.name}</h3><p>{s.text}</p><span className="arrow" aria-hidden="true">↗</span></a>)}</div></div></section>
 <section className="container about section" id="about"><div><p className="eyebrow">ABOUT VLB</p><h2>简单，是长期主义。</h2></div><div><p>VLB 是持续建设的技术生态。我们倾向于开放标准、独立产品与轻量化部署，不为复杂而复杂。</p><a className="textlink" href="https://helibin.com">了解创作者 Helibin ↗</a></div></section></main>
 <footer><div className="container foot"><img src={logo} width="115" alt="VLB"/><span>© VLB · 技术与产品生态</span><a href="https://auth.vlb.cn/about">认证服务说明</a><a href="https://demo.vlb.cn">演示入口</a><a href="/privacy/">隐私政策</a><a href="/terms/">服务条款</a></div></footer></>;
}
const favicon=document.createElement('link');favicon.rel='icon';favicon.href=icon;document.head.append(favicon);
createRoot(document.getElementById('root')!).render(<App/>);
