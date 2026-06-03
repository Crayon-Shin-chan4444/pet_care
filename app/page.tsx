import { SpaceCarousel } from "@/components/space-carousel";

const services = [
  {
    icon: "沐",
    title: "基础洁净浴",
    text: "温水冲洗、专用香波、耳眼清洁、吹干梳通，适合日常清洁保养。"
  },
  {
    icon: "剪",
    title: "造型修剪",
    text: "脚底毛、腹底毛、脸型和整体轮廓修剪，保持清爽又不失可爱。"
  },
  {
    icon: "护",
    title: "皮毛护理",
    text: "针对干燥、打结、换毛期毛躁等情况，提供深层润毛和开结护理。"
  },
  {
    icon: "幼",
    title: "幼宠适应",
    text: "短时段、低噪声、分步接触吹风和洗浴，让第一次洗护更轻松。"
  }
];

const process = [
  ["到店评估", "确认体重、毛况、皮肤状态和护理目标，避免过度清洁或误剪。"],
  ["分区洗护", "耳眼、爪垫、腹部和尾部细致清洁，敏感宠物会安排中途休息。"],
  ["吹干梳理", "使用低刺激风力配合梳通，降低潮湿引起的皮肤不适。"],
  ["交付反馈", "同步护理记录、下次洗护建议和居家梳毛重点。"]
];

const prices = [
  {
    title: "日常洁净",
    price: "¥88",
    featured: false,
    items: ["基础洗浴吹干", "耳眼清洁", "指甲修剪", "基础梳毛"]
  },
  {
    title: "精致洗护",
    price: "¥168",
    featured: true,
    items: ["日常洁净全套", "脚底毛与腹底毛修剪", "润毛护理", "护理记录反馈"]
  },
  {
    title: "造型护理",
    price: "¥268",
    featured: false,
    items: ["精致洗护全套", "整体造型修剪", "深层开结梳理", "定制造型建议"]
  }
];

const testimonials = [
  {
    name: "团团的主人",
    pet: "8岁比熊｜皮肤敏感",
    rating: "5.0",
    text: "之前洗护后容易抓痒，这次护理前先看了皮肤状态，沐浴露也换成更温和的。回家两天都很放松，毛也蓬得很自然。"
  },
  {
    name: "奶油的主人",
    pet: "英短｜怕吹风",
    rating: "4.9",
    text: "店员会分段吹干，中间让它休息，不是一口气硬吹。接回来的时候情绪很稳定，耳朵和脚底也清理得很细。"
  },
  {
    name: "豆包的主人",
    pet: "柴犬｜换毛期",
    rating: "5.0",
    text: "换毛季家里到处都是毛，做完深层梳理后明显少很多。护理记录里还写了回家梳毛重点，这点特别贴心。"
  },
  {
    name: "布丁的主人",
    pet: "贵宾｜造型修剪",
    rating: "4.8",
    text: "没有把脸修得太夸张，会先确认想要的长度和轮廓。成品干净清爽，拍照很好看，也不影响它日常活动。"
  },
  {
    name: "芝麻的主人",
    pet: "幼犬｜第一次洗护",
    rating: "5.0",
    text: "第一次来很紧张，店里先让它适应环境，再慢慢接触水和吹风机。整个过程比我想象中轻松很多。"
  },
  {
    name: "小鱼的主人",
    pet: "长毛猫｜轻微打结",
    rating: "4.9",
    text: "没有直接剃掉，先评估打结位置，再一点点开结。处理完毛顺了很多，也提醒了哪些部位以后要多梳。"
  }
];

export default function Home() {
  const testimonialLoop = [...testimonials, ...testimonials];

  return (
    <>
      <nav
        className="sticky top-0 z-20 flex items-center justify-between gap-6 border-b border-ink/10 bg-paper/90 px-[clamp(18px,5vw,72px)] py-4 backdrop-blur"
        aria-label="主导航"
      >
        <a className="flex items-center gap-3 whitespace-nowrap font-extrabold" href="#top" aria-label="沐爪宠物洗护店首页">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf text-xl text-white">爪</span>
          <span>沐爪宠物洗护店</span>
        </a>
        <div className="hidden items-center gap-[clamp(14px,2vw,30px)] text-sm text-muted md:flex">
          <a className="hover:text-leaf" href="#services">
            洗护服务
          </a>
          <a className="hover:text-leaf" href="#process">
            护理流程
          </a>
          <a className="hover:text-leaf" href="#pricing">
            套餐价格
          </a>
          <a className="hover:text-leaf" href="#booking">
            预约到店
          </a>
        </div>
        <a className="button hidden sm:inline-flex" href="#booking">
          立即预约
        </a>
      </nav>

      <main id="top">
        <header className="hero-bg relative grid min-h-[calc(100vh-73px)] items-end overflow-hidden">
          <div className="mx-auto w-[min(1180px,calc(100%-36px))] pb-20 pt-24 text-white">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-3 py-2 text-sm font-bold">
              安心洗护 · 可视化护理 · 一宠一浴巾
            </span>
            <h1 className="m-0 max-w-[760px] text-[clamp(42px,7vw,86px)] font-extrabold leading-[1.02] tracking-normal">
              把毛孩子洗得干净，也照顾到它的情绪。
            </h1>
            <p className="my-6 max-w-[590px] text-[clamp(17px,2.1vw,22px)] text-white/90">
              沐爪为猫狗提供基础洗浴、精致修剪、皮毛护理和幼宠适应洗护。全程温和安抚，护理前后都会记录宠物状态。
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a className="button" href="#booking">
                预约洗护
              </a>
              <a className="button button-secondary" href="#pricing">
                查看套餐
              </a>
            </div>
          </div>
        </header>

        <div className="relative z-10 mx-auto -mt-10 grid w-[min(980px,calc(100%-36px))] overflow-hidden rounded-lg bg-white shadow-soft md:grid-cols-3">
          {[
            ["12年", "主理人宠物护理经验"],
            ["4.9分", "到店用户平均评价"],
            ["30分钟", "预约前免费皮毛评估"]
          ].map(([value, label]) => (
            <div className="border-b border-line p-6 md:border-b-0 md:border-r last:md:border-r-0" key={label}>
              <strong className="block text-3xl font-extrabold leading-tight text-leaf md:text-4xl">{value}</strong>
              <span className="text-sm text-muted">{label}</span>
            </div>
          ))}
        </div>

        <section className="page-section overflow-hidden bg-soft">
          <div className="section-head">
            <h2>宠物主人反馈</h2>
          </div>
          <div className="mx-auto max-w-[1180px]">
            <div className="testimonial-mask">
              <div className="testimonial-track">
                {testimonialLoop.map((item, index) => (
                  <article
                    className="testimonial-card"
                    key={`${item.name}-${index}`}
                    aria-hidden={index >= testimonials.length}
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="m-0 text-lg font-extrabold">{item.name}</h3>
                        <p className="m-0 text-sm text-muted">{item.pet}</p>
                      </div>
                      <span className="rounded-full bg-leaf/10 px-3 py-1 text-sm font-extrabold text-leaf">
                        {item.rating}
                      </span>
                    </div>
                    <p className="m-0 text-muted">“{item.text}”</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="page-section bg-soft">
          <div className="section-head">
            <h2>干净、明亮、低压的护理空间</h2>
            <p>洗护区、吹干区和等候区分开设置，减少宠物互相影响，也让主人接送更放心。</p>
          </div>
          <SpaceCarousel />
        </section>

        <section id="services" className="page-section">
          <div className="section-head">
            <h2>常用洗护项目一次配齐</h2>
            <p>根据宠物体型、毛量、皮肤状态和性格安排护理方式，减少等待和不必要的刺激。</p>
          </div>
          <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article className="service-card rounded-lg border border-line bg-white p-7 shadow-[0_12px_30px_rgba(45,75,65,0.08)]" key={service.title}>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-soft text-xl font-extrabold text-leaf">
                  {service.icon}
                </span>
                <h3 className="m-0 text-xl font-extrabold">{service.title}</h3>
                <p className="mb-0 mt-3 text-muted">{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="page-section bg-soft">
          <div className="mx-auto grid max-w-[1180px] gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-lg shadow-soft">
              <img
                className="h-[360px] w-full object-cover lg:h-[620px]"
                src="https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=1100&q=85"
                alt="干净明亮的宠物洗护空间里，一只狗狗正在等待护理"
              />
            </div>
            <div>
              <div className="mb-6">
                <h2 className="m-0 text-3xl font-extrabold leading-tight md:text-5xl">每一步都让主人看得明白</h2>
                <p className="mt-4 text-muted">
                  到店后先沟通宠物习惯和禁忌，再开始护理。遇到皮肤泛红、耳道异味、严重打结等情况，会及时告知主人。
                </p>
              </div>
              <div className="grid gap-4">
                {process.map(([title, text], index) => (
                  <div className="flex gap-4 rounded-lg bg-white p-5 shadow-[0_10px_24px_rgba(45,75,65,0.08)]" key={title}>
                    <b className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf text-white">{index + 1}</b>
                    <div>
                      <h3 className="m-0 text-lg font-extrabold">{title}</h3>
                      <p className="mb-0 mt-1 text-muted">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="page-section">
          <div className="section-head">
            <h2>透明套餐，按宠物状态选择</h2>
            <p>以下为小中型宠物参考价，大型犬、长毛猫、严重打结或特殊护理会到店评估后报价。</p>
          </div>
          <div className="mx-auto grid max-w-[1180px] gap-5 lg:grid-cols-3">
            {prices.map((price) => (
              <article
                className={`rounded-lg border p-7 shadow-[0_12px_30px_rgba(45,75,65,0.08)] ${
                  price.featured ? "border-leaf bg-leaf text-white" : "border-line bg-white"
                }`}
                key={price.title}
              >
                <h3 className="m-0 text-2xl font-extrabold">{price.title}</h3>
                <div className={`my-4 text-4xl font-extrabold ${price.featured ? "text-white" : "text-leaf"}`}>
                  {price.price} <small className="text-base font-bold">起</small>
                </div>
                <ul className={`mb-7 grid gap-2 pl-5 ${price.featured ? "text-white/90" : "text-muted"}`}>
                  {price.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className={`button w-full ${price.featured ? "button-secondary" : "button-secondary"}`} href="#booking">
                  预约此套餐
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="booking" className="page-section">
          <div className="mx-auto grid max-w-[1180px] gap-6 lg:grid-cols-[1fr_0.95fr]">
            <div className="rounded-lg bg-leaf p-8 text-white shadow-soft">
              <h2 className="m-0 text-3xl font-extrabold leading-tight md:text-5xl">预约到店前，先聊聊它的习惯。</h2>
              <p className="mt-4 text-white/85">
                填写信息后，门店会在营业时间内联系确认时间。怕吹风、怕水、容易紧张或有皮肤问题，都可以提前备注。
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  ["营业时间", "周一至周日 10:00 - 20:30"],
                  ["门店地址", "上海市普陀区宜川路街道陕西北路 1620 号"],
                  ["联系电话", "021-6688-2030"]
                ].map(([label, value]) => (
                  <div className="rounded-lg bg-white/12 p-4" key={label}>
                    <strong className="block">{label}</strong>
                    <span className="text-white/85">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[360px] overflow-hidden rounded-lg shadow-soft">
              <img
                className="h-full min-h-[360px] w-full object-cover"
                src="/images/store-location-map.png"
                alt="沐爪宠物洗护店在上海市普陀区宜川路街道陕西北路1620号的可爱风格地图"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/92 p-5 shadow-soft backdrop-blur md:right-auto md:max-w-[360px]">
                <strong className="block text-leaf">沐爪宠物洗护店</strong>
                <span className="text-sm text-muted">上海市普陀区宜川路街道陕西北路 1620 号</span>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-[1180px] rounded-lg border border-line bg-white p-6 shadow-soft md:p-8">
            <div className="mb-6">
              <h3 className="m-0 text-2xl font-extrabold">填写预约信息</h3>
              <p className="mt-2 text-muted">提交后门店会在营业时间内确认到店时间，也可以提前备注宠物的洗护禁忌。</p>
            </div>
            <form className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 font-bold text-ink">
                主人姓名
                <input type="text" placeholder="请输入姓名" />
              </label>
              <label className="grid gap-2 font-bold text-ink">
                联系电话
                <input type="tel" placeholder="请输入手机号" />
              </label>
              <label className="grid gap-2 font-bold text-ink">
                宠物类型
                <select defaultValue="狗狗">
                  <option>狗狗</option>
                  <option>猫咪</option>
                  <option>其他小宠</option>
                </select>
              </label>
              <label className="grid gap-2 font-bold text-ink">
                预约套餐
                <select defaultValue="精致洗护">
                  <option>精致洗护</option>
                  <option>日常洁净</option>
                  <option>造型护理</option>
                  <option>到店评估</option>
                </select>
              </label>
              <label className="grid gap-2 font-bold text-ink">
                期望日期
                <input type="date" />
              </label>
              <label className="grid gap-2 font-bold text-ink">
                期望时间
                <input type="time" />
              </label>
              <label className="grid gap-2 font-bold text-ink md:col-span-2">
                宠物情况备注
                <textarea className="min-h-32 resize-y" placeholder="例如：柯基，12kg，怕吹风，最近换毛较多" />
              </label>
              <button className="button md:col-span-2" type="button">
                提交预约信息
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 bg-ink px-[clamp(18px,5vw,72px)] py-8 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
        <span>© 2026 沐爪宠物洗护店</span>
        <span>一宠一消毒 · 一宠一浴巾 · 到店先评估</span>
      </footer>
    </>
  );
}
