// Service worker da Anilha. ferramentas/exportar-web.mjs preenche a versão e a lista de arquivos.
// Só mexe nos próprios caches (`anilha-*`), que guardam arquivos do app. Os dados do dono não passam por aqui.
const VERSAO = 'dea35ac951b9';
const ARQUIVOS = [["_expo/static/js/web/[data]-05185cf19b302a1824a14eba771c8186.js","sha256-qjXJMQSI1L7bFJOQYRs+mv0KVZAIqICFbciyLzFU1z4="],
["_expo/static/js/web/[id]-0592fe85c44fcd4c6fdad6710d0cff1a.js","sha256-0merp92V7KU5eZxvyzMx94qNN5xEMFefTOH0C0+k+Fo="],
["_expo/static/js/web/[id]-1440565aa58a11e8e9c956afede91c49.js","sha256-ho/tux1IfmDbDb8x+2I22xu7KhY8Klc8fRw/OLUYMsQ="],
["_expo/static/js/web/[id]-195fca258f4313a6f4e321b47fbfb49a.js","sha256-CA3keK0CsthmSthPih9/uiuxD0jeeEz0ofhXgvhwaHs="],
["_expo/static/js/web/[id]-26fa5bbbc1cf4fb1d5c2f4a0b3c58bd0.js","sha256-6y3zAGP6X22u0kobYbkYkGOEqQtY3K0WZNLQ/dPzSf0="],
["_expo/static/js/web/[id]-39ff2e6c54be3e40baf1b91806d6dfa7.js","sha256-81IEUX+Zc+ux+jGvPvl6Kp0SjiPzs/8ckNU8+26cwWA="],
["_expo/static/js/web/[id]-54f2f8a29795e5560cff8a2adce0683c.js","sha256-JioVR6hVDUjiDbSlkS0ursy+H6X1SY+3D+N4hWLzWP8="],
["_expo/static/js/web/[id]-5ed2f3c1580e3fe1effee1a10c7d152f.js","sha256-nxX1om6u26w572gCU46c6MhnxtZ9V/OgW+Nr4UadeI4="],
["_expo/static/js/web/[id]-9348e382103b714b2ac2cd64bb372b01.js","sha256-0nn7u8Llp4U4oQhLiJrBcsK1Gkv16A/9OpSNMPWZi98="],
["_expo/static/js/web/[id]-cc67718de01b8b0a9fc12ad28b3f3267.js","sha256-p5a5013Cz/NCNJGzIvydgaSj+4wQKrKH42YWrFRPGTA="],
["_expo/static/js/web/[id]-e1d24f87e81f187530a828bf339e2672.js","sha256-rbUGS5fFoU8Q526PKKJz6kPo3k4259oOFdgfqBfdNf4="],
["_expo/static/js/web/__common-49498f2a2555efd4e262494324f98d5a.js","sha256-ISVyASJb3BVgwZemMoZ0+4xZ5QVs/CTjRnq68VjPtnY="],
["_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","sha256-btQoFBBw9jer+uLRwFvLQZXJSwOwY2hRNeK7xaX0mdA="],
["_expo/static/js/web/_layout-74ea3d9056fdc7c94c28870d6617c6e5.js","sha256-lg1K4CZ5hGnSfvUCtwZG1fa97+YCNdp4tjrTjAuU+3w="],
["_expo/static/js/web/_layout-9254266be531bbd4938e3d3e1512f1e4.js","sha256-b9a11ePl4FwNyIvJzKfXHymHD+4bKjCLnSyM8D5bZlo="],
["_expo/static/js/web/adicionar-5703cbcf77d83a343c93c1a0a821b795.js","sha256-CYvPjvgzPSqG7VvtCvyeRn1ADyOc459vJRB/VFGy7aw="],
["_expo/static/js/web/backup-2bf413c01008f19cb817b606cd282d99.js","sha256-Oousszl9kYlnfLU5uRvMyMpCwGX4pB9Hmkd51Q5GJcY="],
["_expo/static/js/web/calendario-5adae010ca64f4b7f4b33c2c36cd4345.js","sha256-zh7qRdljlMJzOG7w7cBkUTXly9PwbqkTB/DPE/v/9yQ="],
["_expo/static/js/web/ciclos-e349bd440ab4185c0262c466030228da.js","sha256-nPuf6IMoY3CCxZit8d9xT6cBX6oUf2nWR/frhAF4LKc="],
["_expo/static/js/web/corrida-9cb9c757d49e273f5e9fed0068f01be3.js","sha256-+FvWwkrRaXysBxG+cT4RExPCfsggvPzXnItef1lW61k="],
["_expo/static/js/web/diagnostico-37e73bd8c17a66b5ccec15e941d1b0c6.js","sha256-S9mAbUpgymQ0Qc+QwhUZ6wHOg4YuTaPl3Ki5ZPMM6xQ="],
["_expo/static/js/web/editar-cf96befff0557bf4503aff69669ceb20.js","sha256-4edbqth2+TGmLDRAtK482cnUPz56Y8kkLSXIKDRbbD4="],
["_expo/static/js/web/entry-4e9a07f210448275c96ec0ba2f8a7e96.js","sha256-SRsZ/y1UIAL/oVZ9JSD/5JNfyV69QXXBHL1Fz7YmG4w="],
["_expo/static/js/web/excluidos-73bef2c0c8160be40a72a9a65d77589d.js","sha256-JL82oxmskXzj7uSP8olw8C2iEvW8VNP+ZJoGcT4+fvk="],
["_expo/static/js/web/finalizar-6c2a521db8a5140f17ccedac2d835f83.js","sha256-53fOJ+qAuNdb/b6LpVeSCYpz6QDGsr13pK3TztMuaOg="],
["_expo/static/js/web/galeria-1008354cd9fedf7e01a5b82f6a2718a2.js","sha256-iyfRAo9n5d3qgujGLd0c5N+CFDAxpi/xvnU476vp7Bc="],
["_expo/static/js/web/index-42755d31ec9997782cff73f910af0b71.js","sha256-ftT5bgJrNzsLRNTgWLoSkWGyaL+Kw91Pncscvwos3Ns="],
["_expo/static/js/web/index-6f9e03e631f6a3dc57b7ee6ee27e3141.js","sha256-a9lh0MKzsH2KGejXIFpDkYRcqzIVH/4HxlMf32WCUVI="],
["_expo/static/js/web/index-9215cf93b6979751a997bbc5f25fd323.js","sha256-TFO117PMM2Utd2MwekLahFyOVACcI+S3eOsiod+VsBM="],
["_expo/static/js/web/iniciar-8d1277ca7003bed71855c9eb96fd43f0.js","sha256-43X7XM8HuJuvjXXq5CDaL2lgGjt/W3ZdUbbNNm8sazU="],
["_expo/static/js/web/medidas-bc693b6d794be906639f8006a5955fbd.js","sha256-/0iWk5clQoVzF4En5rhBPo8H5XMZ4lhhS+0E85sPfS0="],
["_expo/static/js/web/metas-243a3dc90580ceae1fb03c4a6e315190.js","sha256-42nQCmKRecptY715t30c+HMau6wo0lkcp84vFrmhK3w="],
["_expo/static/js/web/modelos-86a270ab4e2de9384f3cd465af9ac5bc.js","sha256-pwriI1+WLGDXSlKSHl20kXiYkYrdnwxyv8v1DOavUBE="],
["_expo/static/js/web/novo-deecf9bf4ff9f6e09b6e4ef3f4c2aae0.js","sha256-lSMHEaTxj7NexpA0Cc/zYdE6i5p4/5cU4tuc5hzfYa0="],
["_expo/static/js/web/perfil-0aec8faf981cf596733b808d10f4a03b.js","sha256-tGh2501jeYvyYQ7f2XkY1mflc/Br8ynK7Ozv2VZrCVY="],
["_expo/static/js/web/planejar-5456331bca1297bbd9f95ba1a19e60c2.js","sha256-/kqaVrWXzoD3VhY6CPeYaNTW5wgzHoxML9d9gDyQK98="],
["_expo/static/js/web/programar-62d7cfe5f05db65b24aa9ba698023687.js","sha256-c1qtPg3d/5JmDAkrol6T7A6WxI/CCZTDU3Z0YMMYSSw="],
["_expo/static/js/web/progresso-f5d3f53ac9657d60389486625cfa1deb.js","sha256-WVyd0EFOp9LcGNw5AxNQlkTamUCmW4zhqQuJXB6Nejo="],
["_expo/static/js/web/recuperacao-b00955cae66c51c0f195ca407373ab70.js","sha256-Iq2kJ0e8Q/KMrYBCp6UkVE3LhHet1dM7kwysxtF0zik="],
["_expo/static/js/web/registrar-16c4ed3b1f3b69c26391875d1fd5540d.js","sha256-wRCP/u7ONOmCnpdE0ZeVh/cD09w0SP5p6YQv3cBiAno="],
["_expo/static/js/web/sobre-22421a41cc4c7df0af444d6db7d2913c.js","sha256-UOiNtlrFCGEIGWyjzpjJF2Ee4AUsGNSim3b5QDIxvTg="],
["_expo/static/js/web/treinos-224fe3120be31c650ef9a6abc3d577d8.js","sha256-eDY8uzVWSsMsEn+CrGdf7yT5Cvk4HSMLvv3LRONfZp0="],
["_expo/static/js/web/worker-0c01a317731e8023a57592c1578eb37c.js","sha256-m59a7tpcfy912/EyBJwy82PoFZtxDJcCf3JxoGMjcXs="],
["assets/node_modules/@expo-google-fonts/barlow-condensed/600SemiBold/BarlowCondensed_600SemiBold.6917d6f7470c1aedebcfa8c66b5c2a37.ttf","sha256-Vxu9q/G8pHDuhNUbd/4C7Tue+ibXV5nvPdjdh7OLqeA="],
["assets/node_modules/@expo-google-fonts/barlow/400Regular/Barlow_400Regular.9373fb661b5c2954ab84d1b7f42774fe.ttf","sha256-d/saxU0s65gOPr36ep0PZOhaZuT9+3+RSnsKoI+zOl0="],
["assets/node_modules/@expo-google-fonts/barlow/500Medium/Barlow_500Medium.bdffb48240a3383080812d6830ff6f54.ttf","sha256-8fV+22YE9UT/dYBc43//zQWuAMMIsKDoPSjaH6qQL+E="],
["assets/node_modules/@expo-google-fonts/barlow/600SemiBold/Barlow_600SemiBold.29527ab52af2334e2bcb6290c8692f70.ttf","sha256-B+o/8nQ89nFhIqUgxebxrtDnXAebw7deUS+/GoXK75s="],
["assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","sha256-beyjK1a5f6H6h/rNaZa0bMRRkKVTQA5/698dIJMJm1c="],
["assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","sha256-wV7HKnTROVchGAgxPVw13rf3YGxtItvdzrAADU4FR60="],
["assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","sha256-ppou21tsYLhDPVttI8afUgzNimAvP2DnmW5Ilxi8F1w="],
["assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","sha256-cIp5z1YbiipIUM4CVFhNOlIxBGvgj7f630tu39sxF4s="],
["assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","sha256-J/TSKdRAklv3IS1d//pF1Zayx7O7KQXJa4ObIIGh2+s="],
["assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","sha256-mtuMXvypMuK3MrKT2oE70uMZUiYwVrzp4lF/7A8LanY="],
["assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","sha256-hM9es7ICUPaeDkczvrTaX0F/BoKJKlrRteYlcHU8IbE="],
["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","sha256-0Dpc16Zu8QxRR5FvnVh4stCgpa1G9AWjHNmWfvqlWv0="],
["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","sha256-q1YT0s5w+mfFkm6DE1NmSUUZn8GV+m/nbF/jzsRS4xo="],
["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","sha256-xOVOagp95jaqFTN4+8YupKQWlb/t+Af5Dfexj/1zP2c="],
["assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","sha256-yGu0he7mh+BsUA/EI09RpnhLRTDCrhHQx2SBEQvOMQU="],
["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","sha256-sbwYEMoj4sOM12lxxDWR1yYWEGEkDYt5KwV1cZbdtSg="],
["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","sha256-y9+SE+VfZcSNB2rNhCO3ya7k8bgRAf9slaOMTNioZGE="],
["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","sha256-0FydMNefRaeOVYWi5+xnxqBqiD3ZE34dUFnoyHszznY="],
["assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","sha256-IyXFOnPlTEOMu8YN/92LUT1HG6QuL1ZxPvQEuV4Mofw="],
["assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","sha256-XQdeDCh8T0RBtbXI/H6lzSfBG7YX7OoJdVlVvLGIkIM="],
["assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","sha256-rPaRlXo7zOfRlYVtzpilzxTc4QvqKKpcELNVDAeOI7U="],
["assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","sha256-78edo8TJffsVcb/2IClYqwUpxaox6DkmAFeLPjWdFEc="],
["assets/node_modules/expo-sqlite/web/wa-sqlite/wa-sqlite.5e61fe84c4a4f49e0b1a33661b45c791.wasm","sha256-mjF84nHqx1cXEYOgUoZvVVP44jTdwQxjrymdjiK4axw="],
["favicon.ico","sha256-TwsmGlkBmrmm6AE+meMNXsyPjWOa1ff0c9sva/bqz+k="],
["icones/app-192.png","sha256-LYkCpYhq8ek8WqOtG1JRCYzG91peEN9nd3An6+g1RKU="],
["icones/app-512.png","sha256-aFYuoPVHRvA25LZDjZ+g4KiqWXHtZu0d+PWSAHRtRL8="],
["icones/apple-touch-icon.png","sha256-MtKCEF6PDXV74LcdXthvkjmsc8Blw4+mpku8g0rF+Ko="],
["./","sha256-WVQyw21Keei1fE7/umlrgL2iizGmA0KNXtUh8WP6WsY="],
["manifest.webmanifest","sha256-YeJ2zxmRZVqhJiPUIAE6zyqcd5InNQZLr5T6zI7snTs="]]; // [caminho relativo, sha256]
const PREFIXO = 'anilha-';
const MEU = PREFIXO + VERSAO;
const INICIO = self.registration.scope;

// Tudo ou nada, e conferido: se faltar um arquivo ou vier de outra publicação, a versão atual continua valendo.
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(MEU)
      .then((c) => c.addAll(ARQUIVOS.map(([caminho, integrity]) => new Request(new URL(caminho, INICIO), { cache: 'reload', integrity }))))
      .catch(async (erro) => {
        await caches.delete(MEU);
        throw erro;
      }),
  );
});

// A página pede a troca na abertura, antes do banco e nunca com treino aberto (src/funcionalidades/sistema/versao.web.ts).
self.addEventListener('message', (evento) => {
  if (evento.data === 'trocar') void self.skipWaiting();
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    (async () => {
      const outros = (await caches.keys()).filter((nome) => nome.startsWith(PREFIXO) && nome !== MEU);
      // A anterior fica: uma página ainda aberta nela pode precisar de telas que não carregou.
      await Promise.all(outros.slice(0, -1).map((nome) => caches.delete(nome)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (evento) => {
  const { request } = evento;
  if (request.method !== 'GET' || !request.url.startsWith(INICIO)) return;
  evento.respondWith(responder(request));
});

async function responder(request) {
  const meu = await caches.open(MEU);
  if (request.mode === 'navigate') return (await meu.match(INICIO)) ?? fetch(request);
  return (await meu.match(request, { ignoreSearch: true })) ?? (await caches.match(request, { ignoreSearch: true })) ?? fetch(request);
}
