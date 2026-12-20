/* IELTS 备考中心 · 学员登录守门脚本
   账号与密码哈希由此文件校验；页面在 </head> 前引用本脚本。
   data-guard="0" 时不拦截（登录页用）。 */
(function () {
  var SALT = "IELTS::v1::2026";
  var TTL  = 30 * 86400000;
  var KEY  = "ielts_session_v1";
  var ACC  = {"stu01":"1b4f94947515306c8dede42d71df5f683b4fe6312c35ad63139fd2c8da2072f2","stu02":"3382917c8baa5268626d9820870f9e322c81cc3086c024536b50c82a7bf4897b","stu03":"7d18ec839a01d21da91e5144dd26462e88504f0064c02aacd8eba2a91c0bf513","stu04":"998b8bdd2f7ac7ecd4cd542344d9df350bf7eb936242b4c75060774ac6c8f261","stu05":"e9f479b523d94e7dad5e9d613e655f440ae75845e43cd1a87eddde681a13a8e8","stu06":"aea6f4e51f0da5aa966270f0d153ad21f61142ed9e8237e6f85c75354075d503","stu07":"f5b2244df14457c19a0126d36cea6a7338d82296a1a8eb3e56c15cbf3fcd55f8","stu08":"04fb132f4593537c6b56682b6cc22646a81ef4df77b5692bbc4561fc5d4f5412","stu09":"83ce796d804ee31c1d437444a75540fc4ba58b8be11dc5f95fb1586ba9d33012","stu10":"570c002c1b6c780b782343494c0cec0457a2cc2837b0048794bfd5ec1c16bbbf","stu11":"a326c3a9f61c68dc226ef2055874ee6a9e4bb716b16d62e6da697c52031530bb","stu12":"324e7a6649ee5bc6c1b259fabb002f19af2f0586e834569b6edaecbf6d0cf587","stu13":"f303bca53318a0e61e504d347e712a1bb809d9d2f5feaaabfe9f740113b7bd7f","stu14":"c1a1754800551daca5c1babf8f048e7524b9368cdf2f95dcf489d5ed4d819b70","stu15":"b3272515a3cbf724ee851d42356cc03bd024b2e70502cb890c50edd1bdebea7e","stu16":"6d7ccd5d8458d4113834ef0de035b739d7654975b3131499811f132a193afbbc","stu17":"b1b11e017edf0b7fa3480681be4d08b178a12be76b363caba49dc1ca036de5d2","stu18":"c1a9039e6b335313ac45f3c3976aa37cfd3c9a4b9dceaca1a26806a64c2a2eb3","stu19":"0f1d43bdc814a0c3ef928ba69a0f9588f81118f4c053c280d78c2b0c4c67da4e","stu20":"76812c759c607371fa0be202fb80ec65f6b203d7e5854a7bac90f6d4d6bcdde3","stu21":"7d225805ac8d4687bc6b9f7d5fe02cd82642bb71501ae2bbcdbaf52e350b5075","stu22":"42b7759a954c0a6573168303948aafe966da85d1dd082495a41b207b02d68d37","stu23":"81828ce55f292cba9505cf95b9eb33936e0a038a6149838c99f924c4ed68c09f","stu24":"daf78a563fed140354631eeb7b2dc5947d5a4f20f66394631b37dd17f4d30c6a","stu25":"d9020c492a1cacd3647f2861bb12b9bb395df0413acbf3f258d3da6da9c0133b","stu26":"7f4221afef1f99cf935946930a8fb84082337e5769695921de9725af95063235","stu27":"94c3509d3253d96c5672ff27d8a784e5d595285405b4debbfd8c3f9345b57541","stu28":"9da6acc325f1675dac0203a7afd614a97c6eb84dc0df66be7a19cef2d9d56779","stu29":"1214cb40dcb3478ea60b710e51d08a18590a255f9829680bcbb56482bae7542c","stu30":"dbb2d4356f38ae45745bb30f59183d5bc7ddc4cf21e62a331b856f2b8bbfd5cf","stu31":"c98aaee749fc47dc2aeaec1c1885ab6852004ff46a48afaaa0a2d2d98aa223a2","stu32":"98eb788ecffadee1209e9cd9e77cb648cfff2061a4ee77f8428d13145a03fc5f","stu33":"d194caa26670e1a35fd64e7c2478b6b24a2e6029990d35bfd888a6934ff3ad17","stu34":"89771c5b5ee0c9015f0ec1440075a4e2eb1be5be8125699347eb4431afc39c22","stu35":"91d7c5c503417b71f8f4e132a62978232e454c3f94a13362ac29fa99a7f4851d","stu36":"5d157c7ca6011e26824d207ff9c9a9fc32b267e16f71316963c0d4d6e69b551a","stu37":"38e65e1f68fc55bf2949b3649f73badbeff74edfea49675b6b88a60d50037690","stu38":"eb786affdb60ba242d3591e2b742779ca14e07c467041570aabaff30de622a66","stu39":"5ce50e4e144581bf596ea8fe86b8e541ea2465dd5d8ca0c674fd8790c790f271","stu40":"4458a2ba43022e028dee077f31003ecf6c8814337ecd657852df2703aa16b6ab","lis01":"632eec9ee8ce276a720886c786724a6599457b48c50acc9f6c1f8589c6685956","lis02":"82d63ac139c392ebc1bec65efe4f37a83cb63356da9f1c62fdbde3ffe529c9ca","lis03":"8a00e6a8ed9da7699ed75f01009b2cbe53309988fca23b4db00f9f1fb537d7da","lis04":"840590e2ae831a2af41cc4d4a9f7643fac8e7a1bf76df072109572a20f43dfb5","lis05":"b06ebce066d53a0c8beceb62eba9d2da49e5b33ad2c1e28f78d7b66493d6b682","lis06":"27db8768ce2f5163af58ea7e51bf983febf047ea4fe97d68a27253389c1c58f2","lis07":"5f57c52809e1100541d6422ff26b36f09f7d3882ff0a7413cc18f15958271e60","lis08":"3fc3a91431e67317668eb9bcf401f93bb2772a6d7513e58f81fdf4cf7b5d9f0c","lis09":"f5e9741a9fa377e8b91705c5e425745c1d833d4b835b811ba71f18c28c4b502a","lis10":"8d060e22c910a17f7b98995b6de26fcd624941cccbcefcf7e87b6090a9868026","lis11":"3a7f923212116d2e544cd8ed2960757329962f0c1c354699686a99378d3530b0","lis12":"4ed5b16d33e0a2b34098f744a575be7bde17fca0f1f51ce6f702f29a8ea69b46","lis13":"e322840d8b4db1c10da4ed63fab26d2ebf19dc67ad16fd671fccdb4479df197f","lis14":"5aa39c2bebdada702e05ce893ef112a309383975394bbfc3afb8d2e842ced06b","lis15":"8cf101193e95d118bd877b103f566c1a5006fa828f20749a88ff83f57c07d115","lis16":"a336c2c1a387073abce03b44c06321f2fa7e5d67cd6aca1dee7381cb03ee4142","lis17":"73f7d48a1cfcc6e0998bb5404543c2e08841e71223780f2ab1381807302178ee","lis18":"76591e9c314ffb19cd036226fb10f6925f45fc8bb121378ddecea5aac50a9f4f","lis19":"ef8da4cc87b895d82bdc73e85cb941d9289952fbf653745b49dd4b6869f926b6","lis20":"c642015ec7a2eb8bd09e9fc75b70b225fed292ec7fdabfd5105ce943d8d34ddc","lis21":"7e981fd29d5f5e4bac194f6e3124d4ee11b4153d82db013b901194dc053cec11","lis22":"8aae2d32ecd1bbdc361cacca69350659dfad6b9a6aefadc16e9542b66e8c6b93","lis23":"30060f8dfcb83dd7496cf4a2a0ccf29af38af55d2b104c4051925de3a67d13b8","lis24":"c1130674030aefe6e8f7d31dd3f4417d2862300eb80c069707de15dce19269fb","lis25":"f903383e6c3d072ef98598686df52a5628bc3089595e9278b7554db2f2f14b81","lis26":"f42a1d9eb60618742218839ca77294f2c346860f101dc11ea6410b432f87723f","lis27":"54c39b86171f9c1595e01ae1b42e199733eee9971f9ae6daea9ba95f2e305a50","lis28":"01c7c0929a5781323b63c6609c8ef661b6d576f2c901c3dfd6b788c445e2b23c","lis29":"0c9ef407b87c9bb17df74856f41ef819dc0db3306c477bd8c6a0a6488442a865","lis30":"198a02c5f1e232877aa5896efc79c6cabc61558c0d08b3d4682e7e35cadcf8ae","lis31":"b32515c15c222534f6bbbe88aad75f28ae19b6195995e90ec0a31f8c17724216","lis32":"18c81760a4a4a43e2686f2d08bc4b6ff99018da36c8e59c350e3e4f8575a19c6","lis33":"1f0e98928ca452017e74b8646524a2dda94e211689e1a928857b94114922411b","lis34":"181cecebd9245021d8d814d0520928c60408066af4d7e879f635f3f32e90b9a3","lis35":"afba7d3eda42f3a2e6139284eae4e25c55c7ba0c9061938c651bf783bbe2e55e","lis36":"59d55a7bf2eaafc3a3ce70131c53ae82df771a9cbf7baccf10364ac7e7bee0ad","lis37":"1e50f3e999b1342a388db5859f25f86f9df72779d80021f1bd16593b71504238","lis38":"84ee89f9e1e6538e70ad6f75e43102e83e9eeb59aad71f074bae9062da8809c5","lis39":"f838e00e213959ff61f9ef52ae03ee2f8bed83b9952283f502d93732cdb06248","lis40":"313512343185325c5474d0e907491a7ed32ffba8ab2bb33a0207648ca38aaa11","rea01":"601e9badac9b8fb578388c1c598a0798f7b98d721a2dedce786f17f0dff85e9e","rea02":"fb7d65875415286ca34bdf31ca6be4f5ab1a2b979d3cd959fc0ff8c2495a0d69","rea03":"dd7bcc3c52ee36c6ecb4eadf3758f25bab5c4527272053f34c7e14f3271761eb","rea04":"e1f3d038fcb02302541e4a8a79762c6f405405055b15173af9552b44e756652f","rea05":"020954654fc8d3f903a40fbb55c1475628416eef2aa1cd1de344c32611ba1372","rea06":"7d38e71835feccf873b449c008c9416c82878fda3ed1b10c1fff4d547bde2a9d","rea07":"746d1fa4f08dc6591222f40b41e3ed81236aa6228372e02390f0dde20d9da587","rea08":"428cbe3f2ef12fd9d3a57893c202341e39866ed5f263a5075d6a7da8cc444ffa","rea09":"cb7cb54ef36eb48a0e6ca15aad32827343679e8d18178cc2c8d3bbea431cca42","rea10":"f1d99aa34a037f19ab3ed92d422cb6269921b12816eae03eaedd8a9dfddb7bca","rea11":"4ce2cd4fc7bbcb09d44ae77efe43abded019aa162ad5a8abf6d9038a3bdfe3e3","rea12":"712f740b5c22c6a88fe078bab9c562cc8e6496c02f77844277986ab7d317abad","rea13":"8dbb42c1dfc4a4090b6d02a766fbdf7e2fdba83d382311957bcd2a7b4fcaf579","rea14":"e63426812fea6d00836ba8f941ef74eee61db39d98e7aaae3da33d92724e9715","rea15":"27d565442c6d29ba3955b58a733a74a8b52ab7e830eae1b85d0bf81b1d728a91","rea16":"bfda8e5cf703d4c55fb18bfc133908c2674a6515f3cdb6bcb382e39e2e37bd6c","rea17":"25af9dd44ae79b4a8d9bd9da432ce2a550f552e6691599f4790fd5131f098ba2","rea18":"4e4c4236e85a52fbe1c8704314dd655c4d11cd70561f40888ad2360a238bbf16","rea19":"11ffe5b0c47aedfb7ad8137ce7a61d88c7915595b3d911342ca8bedaab3b83d6","rea20":"8c2445fdcd4af1f01ac717ddf1b311913fb12cd3d1a9db6411eef2e1816ba7b1","rea21":"e14a0e5bfabb4c2364e21623c9c396d9302159ae0450c74f1ea336300e149ae2","rea22":"8f8d64d8d09def43444c94058817f184a5ec4ac0ebc02f73d5a7f0a460a95234","rea23":"16086e4cd717a1e7aa7d2ff5ce3d63741a769f0320454dfa28e7f5828e864189","rea24":"1d63b12926615f9f5ef25bff42c2d0d6c38bc878e97c0c615dba3c101c9997f6","rea25":"506c1bdb6a596abe19bbeab7fb55b2739b752585536100e61b3b3f898fd885ad","rea26":"c85224b98d8a9704a00e2e273c66b9f9c9e3fcf9a64b3aec66b21f706e905665","rea27":"7828f93766d1e871b468fd801b55a3dfb382201700e9d803796ef579656861f8","rea28":"ec7d09dbdded9cea159657133fec5b616cb2f3bd22c36703eb1d440579df7bf0","rea29":"38df1b6d0f5a0f1cddf3c7ef0c7d15a9c05d5e0dc73b6f0fbd7afbb3e3efb066","rea30":"0b5f97b6b377585fb81ed325dc76d31a05f7b14e11c468135dfbcb938f5813bb","rea31":"2fabdd312867293f71b06dfc9de43fb5edd81f03e06b022e66c4bc5565b8a821","rea32":"b9833409f8f57f385e7baa5d12f779d4e313ffaec70b3e2d7c8b217925c3f373","rea33":"1de7eecdae77cfa65fd4689757046a3664c35571a943aadad6be79a5e66f0e5c","rea34":"95a7781e5df02e004e3f0c7143b8c736755bbd386a170a73dfc97ec41b21ecd7","rea35":"06a8f3fea95eb586daa60d7e3402ef6f34394ac01b9b620ad4286fdddcfe7c47","rea36":"78e61ef1175fc315c78ca8e9ced6d9ffe2229db3b9b9a2121c3e724315d0e38b","rea37":"c08376659b525ac302b244bbbf3921022eed60788cfe31c8b8b27309d52efa03","rea38":"644fbcd36e73a4a665491694227a38e0e8a21f86d3355a6ea193863928e9c2db","rea39":"cf105e59b7b8977c176daa85b3fa47943f9c78f1b367e26abc63cae2c9b06f54","rea40":"f461df4ffe9a3b32830635cd89e34b7398d93bab03be412561b538eb3b78be7b"};
  var ROLE = {"lis01":"L","lis02":"L","lis03":"L","lis04":"L","lis05":"L","lis06":"L","lis07":"L","lis08":"L","lis09":"L","lis10":"L","lis11":"L","lis12":"L","lis13":"L","lis14":"L","lis15":"L","lis16":"L","lis17":"L","lis18":"L","lis19":"L","lis20":"L","lis21":"L","lis22":"L","lis23":"L","lis24":"L","lis25":"L","lis26":"L","lis27":"L","lis28":"L","lis29":"L","lis30":"L","lis31":"L","lis32":"L","lis33":"L","lis34":"L","lis35":"L","lis36":"L","lis37":"L","lis38":"L","lis39":"L","lis40":"L","rea01":"R","rea02":"R","rea03":"R","rea04":"R","rea05":"R","rea06":"R","rea07":"R","rea08":"R","rea09":"R","rea10":"R","rea11":"R","rea12":"R","rea13":"R","rea14":"R","rea15":"R","rea16":"R","rea17":"R","rea18":"R","rea19":"R","rea20":"R","rea21":"R","rea22":"R","rea23":"R","rea24":"R","rea25":"R","rea26":"R","rea27":"R","rea28":"R","rea29":"R","rea30":"R","rea31":"R","rea32":"R","rea33":"R","rea34":"R","rea35":"R","rea36":"R","rea37":"R","rea38":"R","rea39":"R","rea40":"R"};

  var cur = document.currentScript;
  var ROOT = cur ? new URL(".", cur.src).href : "";

  /* ASCII 输入的 SHA-256（不依赖 crypto.subtle，file:// 下也可用） */
  function sha(msg) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
             0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
             0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
             0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
             0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
             0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
             0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
             0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = [];
    for (var i = 0; i < msg.length; i++) {
      var c = msg.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) { bytes.push(192 | (c >> 6), 128 | (c & 63)); }
      else { bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (var i2 = 7; i2 >= 0; i2--) bytes.push((bitLen / Math.pow(2, i2 * 8)) & 255);
    for (var off = 0; off < bytes.length; off += 64) {
      var w = new Array(64), i3;
      for (i3 = 0; i3 < 16; i3++) {
        w[i3] = (bytes[off + i3 * 4] << 24) | (bytes[off + i3 * 4 + 1] << 16) |
                (bytes[off + i3 * 4 + 2] << 8) | bytes[off + i3 * 4 + 3];
      }
      for (i3 = 16; i3 < 64; i3++) {
        var s0 = (w[i3-15] >>> 7 | w[i3-15] << 25) ^ (w[i3-15] >>> 18 | w[i3-15] << 14) ^ (w[i3-15] >>> 3);
        var s1 = (w[i3-2] >>> 17 | w[i3-2] << 15) ^ (w[i3-2] >>> 19 | w[i3-2] << 13) ^ (w[i3-2] >>> 10);
        w[i3] = (w[i3-16] + s0 + w[i3-7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c2 = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i3 = 0; i3 < 64; i3++) {
        var S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i3] + w[i3]) >>> 0;
        var S0 = (a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10);
        var maj = (a & b) ^ (a & c2) ^ (b & c2);
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c2; c2 = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c2) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    var out = "";
    for (var i4 = 0; i4 < 8; i4++) {
      out += ("00000000" + H[i4].toString(16)).slice(-8);
    }
    return out;
  }

  function roleOf(u) { return ROLE[u] || "A"; }

  window.IELTS = { acc: ACC, sha: sha, salt: SALT, key: KEY, ttl: TTL, root: ROOT, role: ROLE, roleOf: roleOf };

  if (cur && cur.getAttribute("data-guard") === "0") return;

  /* 任意页面加 ?logout=1 即可退出登录 */
  if (/(^|[?&])logout=1?(&|$)/.test(location.search)) {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.replace(ROOT + "login.html");
    return;
  }

  var ok = false;
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var o = JSON.parse(raw);
      if (o && o.u && ACC[o.u] && o.k === ACC[o.u] && (Date.now() - o.t) < TTL) ok = true;
    }
  } catch (e) {}

  if (!ok) {
    var next = location.pathname + location.search + location.hash;
    location.replace(ROOT + "login.html?next=" + encodeURIComponent(next));
  }


  /* ---- 权限：lis* 仅听力；rea* 仅阅读 ---- */
  var LISTEN_ALLOW = {"": 1, "index.html": 1, "listening.html": 1, "listening_books.html": 1,
    "spot_dictation.html": 1, "dialogues.html": 1, "lectures.html": 1,
    "numbers.html": 1, "vocab_study.html": 1, "gongpai_dictation.html": 1, "part2_vocabulary.html": 1, "login.html": 1};
  var READ_ALLOW = {"": 1, "index.html": 1, "login.html": 1};

  function relPath() {
    var base = "";
    try { base = new URL(ROOT).pathname; } catch (e) {}
    var p = location.pathname, r = p;
    if (base && p.indexOf(base) === 0) r = p.slice(base.length);
    return r.replace(/^\/+/, "");
  }

  if (ok) {
    var rp = relPath(), ur = roleOf(o.u);
    if (ur === "L" && !LISTEN_ALLOW[rp]) {
      location.replace(ROOT + "index.html?deny=1");
      return;
    }
    if (ur === "R" && !(READ_ALLOW[rp] || rp.indexOf("reading/") === 0)) {
      location.replace(ROOT + "index.html?deny=1");
      return;
    }
  }
})();
