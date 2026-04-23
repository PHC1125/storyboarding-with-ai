/* ============================================================
   STORYBOARDING WITH AI — Gallery JS
   Floating physics, hover interactions, lightbox, download
   ============================================================ */

const BASE = 'images/';

const IMAGES = [
  { file: 'ee6b0fe56_generated_image.png', prompt: '机械恶狼吹得脑缺氧直挺挺地躺在地上，三只小猪高兴的抱在一起呆在猪小弟的砖房里，科幻风格16:9横图' },
  { file: '6defd9646_generated_image.png', prompt: '这张' },
  { file: 'e4c67b146_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一艘高科技太空舱击败了一只工业风格浓厚的机器狼' },
  { file: '6ec7732b3_generated_image.png', prompt: '画一张小猪乔治用核弹把星际机械恶狼炸毁的照片' },
  { file: '4324ab510_generated_image.png', prompt: '狼直挺挺的躺在地上，双眼闭上，脑缺氧了，三只小猪是前面生成的那三只，相互抱在一起，十分开心科幻风格' },
  { file: 'eacf09b68_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一艘高科技太空舱击败了一只工业风格浓厚的机器狼' },
  { file: '4e0ade594_generated_image.png', prompt: '一隻穿著高科技裝備的兔子，正在極速奔跑，充滿未來感的賽道，低角度仰拍，特寫，充滿速度感。' },
  { file: 'e8cc61b98_generated_image.png', prompt: '有一只身材小的猪，正对着我们，穿着宇航服有一只长得很凶猛的机械狼，背对我们落荒而逃，小猪旁边还有一个华丽飞船，横图' },
  { file: 'cde418f51_generated_image.png', prompt: '嗯' },
  { file: '3cf4374c8_generated_image.png', prompt: '有一只身材小的猪，正对着我们，有一只长得很凶猛的机械狼，背对我们落荒而逃，小猪旁边还有一个华丽飞船，横图' },
  { file: '5bd1fccaa_generated_image.png', prompt: '猪小弟的砖房太坚固了，恶狼吹得脑缺氧，倒在了地上耗尽所有力气小猪们十分开心，相互拥抱在一起，16:9横图科幻风格' },
  { file: 'b81ce107a_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只工业风格浓重的巨大机器狼摧毁了由金属废料构成的太空舱和由钢铁构成的太空舱' },
  { file: '4baafe82f_generated_image.png', prompt: '动漫画风' },
  { file: '98c8b9cbd_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只工业风格浓重的巨大机器狼摧毁了由金属废料构成的太空舱和由钢铁构成的太空舱' },
  { file: 'aa1efb8d9_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只工业风格浓重的巨大机器狼摧毁了由金属废料构成的太空舱和由钢铁构成的太空舱' },
  { file: 'e543e8627_generated_image.png', prompt: '狼改成科幻恶狼，嘴里有高压气泵炮，房子保存，准备吹翻他们的房子，眼冒红光有尖锐牙齿科幻风格16:9横图' },
  { file: 'c5a4cd7de_generated_image.png', prompt: '有一只胖猪和一只身材中等的猪，背对着我们，穿着宇航服，有一只长得很凶猛的机械狼，正在摧毁他们的房子，一个破烂，还有一个是用钢铁磨成的两个都是飞船，16:9横图' },
  { file: '97472adb2_generated_image.png', prompt: '整个图符为16比九' },
  { file: 'bbc56b444_generated_image.png', prompt: '有一只胖猪和一只身材中等的猪，背对着我们，有一只长得很凶猛的机械狼，正在摧毁他们的房子16:9横图' },
  { file: 'acb1de1a8_generated_image.png', prompt: '帮我生成一个巨大的机械狼嘴里有红色的炮，对准在太空中用垃圾随便搭建的太空舱中的小猪，并将太空舱摧毁' },
  { file: 'cedf8655e_generated_image.png', prompt: '保存这只狼，但是房子是猪小弟的砖房科幻风格16:9横图' },
  { file: 'de3d35d6c_generated_image.png', prompt: '改的稍微有一点科幻的图片' },
  { file: 'c25b9c955_generated_image.png', prompt: '把上面这张图改成在太空中嗯，体现出他整个飞船是用铁片做的你的背景要是比较黑的宇宙' },
  { file: 'ec63b803a_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用纳米材料在太空中建造高科技太空舱' },
  { file: '44ce498eb_generated_image.png', prompt: '一只机械恶狼，有尖锐的牙齿，眼冒红光，嘴里有高压气动炮，准备攻击吹翻他们的房子科幻风格，16:9横图' },
  { file: '1df7e43fb_generated_image.png', prompt: '制作机械恶狼把两个穿机械服的猪杀死特写机械狼的嘴脸的两只猪的尸体科幻风格比例16:9' },
  { file: '24cee2f60_generated_image.png', prompt: '把这张图片细节化' },
  { file: '1434dd16e_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用纳米材料在太空中建造高科技太空舱' },
  { file: 'e780dc502_generated_image.png', prompt: '一只身材较小的小猪穿着宇航服，之前图片生成最小的猪一样，在右下角的地方，他正打造一个最新版的宇宙，飞船有钻石钢铁黄金之类的，但十分华丽，十分坚硬，中景镜头16:9横版' },
  { file: '89de8a9aa_generated_image.png', prompt: '帮我生成一个巨大的机械狼、嘴里有红色的炮对准在太空中用垃圾随便搭建的太空舱中的小猪，并将太空舱摧毁，图片为19：6横图' },
  { file: 'ba0c24662_generated_image.png', prompt: '生产的' },
  { file: 'fc5160650_generated_image.png', prompt: '不是大哥只猪的太空舱长这样啊' },
  { file: '1306e0e2a_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用钢铁在太空中建造太空舱' },
  { file: '204f58669_generated_image.png', prompt: '一只身材较小的小猪穿着宇航服，在中间偏右边的地方，他正打造一个最新版的宇宙，飞船有钻石钢铁黄金之类的，但十分华丽，十分坚硬' },
  { file: 'db02648e3_generated_image.png', prompt: '他太空舱那不知道他捡了垃圾呀' },
  { file: '6f12984bc_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用钢铁在太空中建造太空舱' },
  { file: '74511f00a_generated_image.png', prompt: '猪小弟那你正在用砖头砌房子，猪小弟戴眼镜，搭得很仔细，穿宇航服，中景图，16:9横图科幻风格，这个房子搭了他身体的一半高' },
  { file: '32d859114_generated_image.png', prompt: '帮我生成一个巨大的机械狼、嘴里有红色的炮对准三只小猪，图片为19：6横图' },
  { file: '1e86d568d_generated_image.png', prompt: '画一张小猪乔治用核弹把星际机械恶狼恶狼和两只小猪炸成烤乳猪的照片' },
  { file: 'b6b1cc709_generated_image.png', prompt: '生成猪小猪垃圾袋里的细节，再加上他制造的这个飞船的模型放在他的时候，然后他整只猪是在太空中图幅为16:9' },
  { file: '562627ffb_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片主角是三只小猪' },
  { file: '94899d562_generated_image.png', prompt: '三只小猪在一种太空舱里面愉快的生活科幻风格' },
  { file: '1b9abe0b7_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片主角是三只小猪' },
  { file: '8d63c3be1_generated_image.png', prompt: '帮我生成一个巨大的机械狼、嘴里有红色的炮，图片为19：6横图' },
  { file: '3305e14fe_generated_image.png', prompt: '猪小弟那你正在用砖头砌房子，猪小弟戴眼镜，搭得很仔细，穿宇航服，中景图，16:9横图科幻风格，这个房子搭了他身体的一半高' },
  { file: 'b1846fc0f_generated_image.png', prompt: '再生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用金属废料在太空中建造太空舱' },
  { file: 'ffb3ba4f9_generated_image.png', prompt: '星际机械恶狼朝有三只猪的太空舱开炮科幻风格' },
  { file: '29a7ae265_generated_image.png', prompt: '一只身材中等的猪穿着宇航服在镜头左下角是蜘蛛跟之前生成的照片里，中间那只猪长得一样，后面是一个用打的钢铁等材料中等，不用太破也不用太华丽中景镜头16:9' },
  { file: 'd005a3be4_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片' },
  { file: '93aa6cbea_generated_image.png', prompt: '画一张小猪乔治用核弹吧星际机械恶狼炸毁并把两只佩奇炸成烤乳猪的图片16:9' },
  { file: 'ec6137098_generated_image.png', prompt: '镜头特写猪二哥的下半身，他正在用铲子挖土，穿着宇航服，旁边有一堆很大的土，科幻风格16:9横图' },
  { file: 'f82323feb_generated_image.png', prompt: '大猪和中猪的太空垃圾空间站和塑料纸箱空间站被星际机械恶狼嘴里的空气炮打飞，他们飞进了黑洞，但小猪的金刚石空间站仍然不动如山，星际机械恶狼灰溜溜地跑了' },
  { file: 'bf56f6cad_generated_image.png', prompt: '两只穿着太空服的小猪逃到了另一只小猪的高级超大太空舱科幻风格' },
  { file: '8e15193bd_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片主角是三只小猪' },
  { file: '4e8d4023b_generated_image.png', prompt: '生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用金属废料在太空中建造太空舱' },
  { file: '85f557cc4_generated_image.png', prompt: '猪小弟那你正在用砖头砌房子，猪小弟戴眼镜，搭得很仔细，穿宇航服，中景图，16:9横图' },
  { file: '106adb5da_generated_image.png', prompt: '生成一副长宽比为16:9的图片，科幻风格，一只穿着太空服的猪用金属废料在太空中建造太空舱' },
  { file: '246405d25_generated_image.png', prompt: '生成一张三只猪，打败了狼结算动画' },
  { file: '91a3fd3b9_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片' },
  { file: '83d9fc551_generated_image.png', prompt: '大猪的太空垃圾空间站和中猪的塑料纸箱空间站被星际机械恶狼嘴里的空气炮吹飞了，但小猪的金刚石空间站仍然不动如山，星际机械恶狼灰溜溜地跑了' },
  { file: 'd7fd2721b_generated_image.png', prompt: '两只穿着宇航服的小猪逃到了一个小猪的超大金刚石太空舱科幻风格' },
  { file: '6cbf7b300_generated_image.png', prompt: '上面三只小猪的表情微笑带点紧张' },
  { file: '8efc4df6e_generated_image.png', prompt: '把这张图片制作成一张比例为16 9的科幻图片' },
  { file: '9909c95ba_generated_image.png', prompt: '他说穿着机械衣服猪小弟和猪小弟的房子把猪小弟拍得聪明一点把他的房子拍的坚固且金碧辉煌科技风格有科技气息材质是金子和金刚石做的科幻风格16:9的比例特写猪小弟和房子' },
  { file: 'e0939fbe1_generated_image.png', prompt: '大猪和中猪的太空垃圾空间站和塑料纸箱空间站被星际机械恶狼嘴里的空气炮打飞了，但小猪的金刚石空间站仍然不动如山，星际机械恶狼灰溜溜地跑了' },
  { file: '3dee23fa6_generated_image.png', prompt: '画一张星际机械恶狼使用激光炮炸毁小猪的太空舱，两只小猪佩奇逃跑的图片16:9' },
  { file: '7b9d3e3ad_generated_image.png', prompt: '三只小猪在制造自己的太空舱一只小猪用了太空垃圾，一只小猪用了碳纤维，另一只小猪用了铁板（图幅为16:9）' },
  { file: 'd3cf7bdec_generated_image.png', prompt: '两只穿着宇航服的小猪逃到了另一只小猪的金刚石太空舱' },
  { file: '623105d69_generated_image.png', prompt: '一只比较胖的猪穿着宇航服，在镜头前面，后面是一个用太空垃圾做的宇宙飞船，飞船破一点，中景镜头，16:9横版' },
  { file: '55147f971_generated_image.png', prompt: '镜头特写猪二哥的下半身，他正在用铲子挖土，穿着宇航服，旁边有一堆很大的土，土里没有水晶，带眼镜 科幻风格16:9横图' },
  { file: 'c3e00f2d4_generated_image.png', prompt: '帮我生成一只穿着宇航服的小猪在太空中用坚硬的中国制造的材料拼成了一个坚硬的太空舱，图片为v19:6横图' },
  { file: '2204ae962_generated_image.png', prompt: '再把这张图片分为六张小的图片' },
  { file: 'c50ae0012_generated_image.png', prompt: '画一张星际机械恶狼想吃佩奇的图片16:9' },
  { file: '502e816b4_generated_image.png', prompt: '星际恶狼嘴里的大炮，摧毁了两只小猪的垃圾的太空舱和塑料的太空舱' },
  { file: 'e312a7fe0_generated_image.png', prompt: '一只比较胖的猪穿着宇航服，在镜头前面，后面是一个用太空垃圾做的宇宙飞船，飞船破一点，中景镜头' },
  { file: '58bd5cc99_generated_image.png', prompt: '分成六张比例为16比九的图片科幻有关于三只小猪' },
  { file: '1a1c387ea_generated_image.png', prompt: '镜头特写猪二哥的下半身，他正在用铲子挖土，穿着宇航服，旁边有一堆很大的土，科幻风格16:9横图' },
  { file: '2806d183c_generated_image.png', prompt: '帮我生成一只穿着宇航服的小猪在在太空中在用了几个比较便携的材料拼成了一个太空舱，19:6横图' },
  { file: 'f78c78e4e_generated_image.png', prompt: '巨大的星际机械饿狼出现，将要摧毁三只小猪的空间站，他的嘴巴里有一个超级厉害的空气炮' },
  { file: 'ff00bcbe1_generated_image.png', prompt: '生成一副长宽比为16:9的图片，科幻风格，在一片太空中，三艘不同的飞船，飞向一颗黑灰相间的星球' },
  { file: 'acb1c0c4a_generated_image.png', prompt: '一只比较胖的猪穿着宇航服，在镜头前面，后面是一个用太空垃圾做的宇宙飞船，飞船破一点' },
  { file: '16c9fa10f_generated_image.png', prompt: '这张图一张一张发出来为16:9' },
  { file: '9c3edf909_generated_image.png', prompt: '其他不变，飞船破一点' },
  { file: '5d31b65c7_generated_image.png', prompt: '拍摄猪二哥的房子和猪二哥 猪二哥也拍的笨拙一点，傻傻的，但是不要有猪大哥那么大 科幻风格 房子用泥土纸板来做简陋一点 特写猪二哥和他的房子 16:9的比例 猪二哥穿着机械太空服' },
  { file: '9c8806a31_generated_image.png', prompt: '画一张小猪乔治用核弹制造军械库的照片 16:9' },
  { file: 'f97cb424d_generated_image.png', prompt: '重新生成（单独生成）：三只小猪用不同的材料在打造自己的太空站' },
  { file: '80ff1e612_generated_image.png', prompt: '把上面图片多加一只小猪' },
  { file: 'fca3469be_generated_image.png', prompt: '小猪用有由中国制造的金刚石造了一座尖尖地空间站，很高级，超级大，它开心极了' },
  { file: '071a33e69_generated_image.png', prompt: '镜头拉近特写猪大哥，头上有三根毛，右脸有一颗大痣，穿着宇航服，手上抱着一堆太空垃圾，背景有一些建筑物，科幻16:9横图' },
  { file: '1fd3c3f12_generated_image.png', prompt: '請製作一張圖，科幻風格，一隻穿著太空衣的聰明小豬，躲在堅固的銀色金屬屋內。窗外有一隻巨大的機械惡狼，嘴裡裝著發光的紅色大砲準備攻擊。低角度仰拍，特寫機械狼恐怖的臉。' },
  { file: 'f0943d25a_generated_image.png', prompt: '一只比较胖的猪穿着宇航服，在镜头前面，后面是一个用太空垃圾做的宇宙飞船' },
  { file: '14cdee829_generated_image.png', prompt: '帮我根据这幅图片生成一张16:9太空科技风格有关于2080年主打歌周二和周小弟打算最近的太空舱的图片，科幻市场' },
  { file: 'e9d01bc2e_generated_image.png', prompt: '帮我生成一只穿着宇航员的小猪在一在太空中躺在一个用太空垃圾随变拼凑的太空舱中、图片是19:6横图' },
  { file: '7de06e0d3_generated_image.png', prompt: '請製作一張圖，科幻風格，一隻穿著太空衣的聰明小豬，躲在堅固的銀色金屬屋內。窗外有一隻巨大的機械惡狼，嘴裡裝著發光的紅色大砲準備攻擊。低角度仰拍，特寫機械狼恐怖的臉。' },
  { file: '0769b9bc6_generated_image.png', prompt: '图片中的三只小猪在各自制造自己的飞船防止太空恶狼的攻击' },
  { file: '17dceb1bd_generated_image.png', prompt: '大猪用太空垃圾造了一座空间站，很破很大，但可以容身' },
  { file: '837951202_generated_image.png', prompt: '他嘴里说的是我不想干、图片是19:6的横图' },
  { file: '591828250_generated_image.png', prompt: '帮我生成一只穿着宇航员的小猪在一在太空中躺在一个用太空垃圾随变拼凑的太空舱中嘴里说着不想干19比六五' },
  { file: '8733bea66_generated_image.png', prompt: '中猪用塑料纸箱造了一座空间站有一点破，很大' },
  { file: '9c87d2eb1_generated_image.png', prompt: '制作一张大哥的房子在太空上 科幻风格 房子需要用垃圾堆来做，然后特写穿机械太空服猪大哥的房子和猪大哥 16:9的比例 手里不要拿武器 画的不要太凶猛 房子在制作的破一点，脏一点' },
];

// ── Starfield ─────────────────────────────────────────────
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let nebulae = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = Math.max(document.body.scrollHeight, window.innerHeight);
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < 280; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random(),
        speed: Math.random() * 0.4 + 0.05,
        twinkle: Math.random() * Math.PI * 2
      });
    }
    // Blue/purple nebula blobs
    nebulae = [];
    for (let i = 0; i < 5; i++) {
      nebulae.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 200 + Math.random() * 300,
        hue: [210, 240, 270, 200, 250][i]
      });
    }
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    // Deep space gradient
    const bg = ctx.createRadialGradient(W/2, H*0.3, 0, W/2, H*0.3, Math.max(W,H));
    bg.addColorStop(0, '#030e20');
    bg.addColorStop(0.5, '#020a1a');
    bg.addColorStop(1, '#010610');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Nebula blobs
    nebulae.forEach(n => {
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      g.addColorStop(0, `hsla(${n.hue}, 80%, 30%, 0.07)`);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    // Stars
    t += 0.012;
    stars.forEach(s => {
      const alpha = s.a * (0.6 + 0.4 * Math.sin(s.twinkle + t * s.speed * 3));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180, 220, 255, ${alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();

  window.addEventListener('resize', () => { resize(); createStars(); });
}

// ── Float Physics ─────────────────────────────────────────
const ITEM_SIZES = [
  { w: 200, h: 140 },
  { w: 220, h: 155 },
  { w: 180, h: 126 },
  { w: 240, h: 168 },
  { w: 210, h: 147 },
];

class FloatItem {
  constructor(index, data, stageW, stageH) {
    this.index = index;
    this.data = data;
    const sz = ITEM_SIZES[index % ITEM_SIZES.length];
    this.w = sz.w;
    this.h = sz.h;

    // Random start position
    this.x = 40 + Math.random() * (stageW - this.w - 80);
    this.y = 40 + Math.random() * (stageH - this.h - 80);

    // Random drift velocity
    const speed = 0.18 + Math.random() * 0.22;
    const angle = Math.random() * Math.PI * 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    // Gentle rotation
    this.rot = (Math.random() - 0.5) * 4;
    this.vrot = (Math.random() - 0.5) * 0.008;

    // Gentle bob amplitude & phase
    this.bobAmp = 6 + Math.random() * 6;
    this.bobPhase = Math.random() * Math.PI * 2;
    this.bobSpeed = 0.4 + Math.random() * 0.5;

    this.hovered = false;
    this.el = null;
  }

  buildEl() {
    const div = document.createElement('div');
    div.className = 'float-item';
    div.setAttribute('tabindex', '0');
    div.setAttribute('role', 'button');
    div.setAttribute('aria-label', `Image ${this.index + 1}: ${this.data.prompt}`);
    div.style.cssText = `
      width: ${this.w}px;
      left: ${this.x}px;
      top: ${this.y}px;
      z-index: ${10 + this.index};
    `;

    const frame = document.createElement('div');
    frame.className = 'img-frame';
    frame.style.cssText = `width:${this.w}px; height:${this.h}px;`;

    const scan = document.createElement('div');
    scan.className = 'scan-line';
    frame.appendChild(scan);

    const img = document.createElement('img');
    img.src = BASE + this.data.file;
    img.alt = this.data.prompt;
    img.loading = 'lazy';
    img.style.cssText = `width:${this.w}px; height:${this.h}px;`;
    frame.appendChild(img);

    const badge = document.createElement('span');
    badge.className = 'item-index';
    badge.textContent = String(this.index + 1).padStart(2, '0');
    frame.appendChild(badge);

    div.appendChild(frame);
    this.el = div;
    return div;
  }

  update(t, stageW, stageH) {
    if (this.hovered) return;

    // Bob offset
    const bob = Math.sin(t * this.bobSpeed + this.bobPhase) * this.bobAmp;

    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.vrot;

    // Wrap around edges with some padding
    const pad = 10;
    if (this.x < -this.w - pad) this.x = stageW + pad;
    if (this.x > stageW + pad) this.x = -this.w - pad;
    if (this.y < -this.h - pad) this.y = stageH + pad;
    if (this.y > stageH + pad) this.y = -this.h - pad;

    if (this.el) {
      this.el.style.transform = `translate(${this.x}px, ${this.y + bob}px) rotate(${this.rot}deg)`;
      this.el.style.left = '0';
      this.el.style.top = '0';
    }
  }

  setHovered(state) {
    this.hovered = state;
    if (this.el) {
      if (state) {
        this.el.style.transform += ' scale(1.55)';
        this.el.style.zIndex = '200';
      } else {
        this.el.style.zIndex = String(10 + this.index);
      }
    }
  }
}

// ── Gallery Init ──────────────────────────────────────────
function initGallery() {
  const stage = document.getElementById('galleryStage');
  const tooltip = document.getElementById('hoverTooltip');
  const tooltipText = document.getElementById('tooltipText');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxPrompt = document.getElementById('lightboxPrompt');
  const lightboxIndex = document.getElementById('lightboxIndex');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const downloadSingleBtn = document.getElementById('downloadSingleBtn');
  const downloadAllBtn = document.getElementById('downloadAllBtn');

  // Stage height: enough room for all floating images
  const stageH = Math.max(window.innerHeight * 3.5, IMAGES.length * 28);
  stage.style.height = stageH + 'px';

  const stageW = stage.offsetWidth || window.innerWidth;
  const items = IMAGES.map((d, i) => new FloatItem(i, d, stageW, stageH));

  // Build and append all elements
  const frag = document.createDocumentFragment();
  items.forEach(item => {
    const el = item.buildEl();
    // Set initial transform
    el.style.transform = `translate(${item.x}px, ${item.y}px) rotate(${item.rot}deg)`;
    el.style.left = '0';
    el.style.top = '0';
    frag.appendChild(el);
  });
  stage.appendChild(frag);

  // ── Tooltip follow mouse ────────────────────────────────
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Position tooltip
    const tx = mouseX + 16;
    const ty = mouseY + 16;
    tooltip.style.left = Math.min(tx, window.innerWidth - 300) + 'px';
    tooltip.style.top = ty + 'px';
  });

  // ── Hover events ────────────────────────────────────────
  items.forEach(item => {
    const el = item.el;

    el.addEventListener('mouseenter', () => {
      item.setHovered(true);
      tooltipText.textContent = item.data.prompt;
      tooltip.classList.add('visible');
    });

    el.addEventListener('mouseleave', () => {
      item.setHovered(false);
      tooltip.classList.remove('visible');
    });

    // Click → open lightbox
    el.addEventListener('click', () => openLightbox(item.index));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item.index);
      }
    });
  });

  // ── Lightbox ────────────────────────────────────────────
  let currentLightboxIdx = -1;

  function openLightbox(idx) {
    currentLightboxIdx = idx;
    const d = IMAGES[idx];
    lightboxImg.src = BASE + d.file;
    lightboxImg.alt = d.prompt;
    lightboxPrompt.textContent = d.prompt;
    lightboxIndex.textContent = `IMAGE ${String(idx + 1).padStart(3, '0')} / ${IMAGES.length}`;
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    tooltip.classList.remove('visible');
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
    currentLightboxIdx = -1;
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
    if (lightbox.hidden) return;
    if (e.key === 'ArrowRight') openLightbox((currentLightboxIdx + 1) % IMAGES.length);
    if (e.key === 'ArrowLeft') openLightbox((currentLightboxIdx - 1 + IMAGES.length) % IMAGES.length);
  });

  // ── Download single ─────────────────────────────────────
  downloadSingleBtn.addEventListener('click', () => {
    if (currentLightboxIdx < 0) return;
    downloadImage(IMAGES[currentLightboxIdx].file, `storyboard-${String(currentLightboxIdx + 1).padStart(3,'0')}.png`);
  });

  // ── Download all ─────────────────────────────────────────
  downloadAllBtn.addEventListener('click', async () => {
    downloadAllBtn.textContent = 'Preparing...';
    downloadAllBtn.disabled = true;

    // Download in small batches to avoid overwhelming the browser
    for (let i = 0; i < IMAGES.length; i++) {
      await downloadImage(IMAGES[i].file, `storyboard-${String(i+1).padStart(3,'0')}.png`);
      await new Promise(r => setTimeout(r, 120)); // small delay
      downloadAllBtn.textContent = `${i+1} / ${IMAGES.length}`;
    }
    downloadAllBtn.textContent = 'All Downloaded!';
    setTimeout(() => {
      downloadAllBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download All`;
      downloadAllBtn.disabled = false;
    }, 2500);
  });

  // ── Animation loop ──────────────────────────────────────
  let t = 0;
  let lastStageW = stageW;

  function animate() {
    t += 0.016;
    const curW = stage.offsetWidth || window.innerWidth;
    items.forEach(item => item.update(t, curW, stageH));
    requestAnimationFrame(animate);
  }
  animate();
}

// ── Download helper ───────────────────────────────────────
async function downloadImage(file, name) {
  try {
    const url = BASE + file;
    const response = await fetch(url, { mode: 'cors' });
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
  } catch (err) {
    // Fallback: open in new tab
    window.open(BASE + file, '_blank');
  }
}

// ── Boot ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initGallery();
});
