const productsData = {
  keyboard: [
    { name: "항공 단자 코일 케이블 (화이트)", icon: "⌨️", basePrice: 28000, stock: true, desc: "커스텀 기계식 키보드 전용 GX16 항공 단자 코일 케이블입니다. 이중 슬리빙 처리로 단선을 방지하며 안정적인 신호를 전달합니다." },
    { name: "항공 단자 코일 케이블 (블랙)", icon: "🖤", basePrice: 28000, stock: true, desc: "무광 블랙 항공 단자와 파라코드 직조 마감으로 데스크테리어에 최적화된 키보드 연결 케이블입니다." },
    { name: "LEMO 스타일 커스텀 케이블", icon: "🔌", basePrice: 45000, stock: false, desc: "프리미엄 푸시-풀 메탈 커넥터를 적용하여 체결감이 뛰어나고 노이즈 차폐율이 높은 하이엔드 키보드 케이블입니다." },
    { name: "직선형 파라코드 C to A 케이블", icon: "🧵", basePrice: 15000, stock: true, desc: "코일 없이 깔끔한 선 정리를 원하는 사용자를 위한 초경량 유연 파라코드 키보드 케이블입니다." },
    { name: "게이밍 8K 폴링레이트 전용 케이블", icon: "⚡", basePrice: 22000, stock: true, desc: "래피드 트리거 및 8000Hz 초고속 폴링레이트 키보드의 입력 지연을 최소화하는 굵은 24AWG 쉴드 케이블입니다." },
    { name: "레트로 베이지 코일 케이블", icon: "📼", basePrice: 31000, stock: true, desc: "클래식 키보드 컬러와 완벽하게 어우러지는 레트로 베이지 톤의 수제작 코일 케이블입니다." },
    { name: "마그네틱 탈부착 키보드 케이블", icon: "🧲", basePrice: 19000, stock: true, desc: "키보드 교체가 잦은 사용자를 위해 자석식 C타입 팁을 적용해 단자 손상을 예방합니다." },
    { name: "RGB LED 발광 C타입 케이블", icon: "🌈", basePrice: 24000, stock: false, desc: "케이블 라인 전체에 은은한 RGB 라이팅이 점등되어 게이밍 환경을 돋보이게 합니다." },
    { name: "L자형 90도 꺾임 키보드 케이블", icon: "📐", basePrice: 16000, stock: true, desc: "모니터 받침대나 좁은 책상 공간에서도 선 꺾임 없이 깔끔하게 연결할 수 있는 90도 커넥터 모델입니다." }
  ],
  charger: [
    { name: "100W 초고속 PD C to C 케이블", icon: "🔋", basePrice: 14000, stock: true, desc: "노트북, 태블릿, 스마트폰까지 최대 100W 출력을 지원하는 E-Marker 칩셋 내장 고속 충전 케이블입니다." },
    { name: "240W 플래그십 실리콘 케이블", icon: "⚡", basePrice: 19000, stock: true, desc: "고출력 게이밍 노트북도 충전 가능한 240W 규격이며, 부드러운 액상 실리콘 소재로 줄 꼬임이 없습니다." },
    { name: "실시간 전력 표시 LED 케이블", icon: "🔢", basePrice: 17000, stock: true, desc: "커넥터 상단 디스플레이를 통해 현재 충전 중인 와트(W) 수치를 실시간으로 확인할 수 있습니다." },
    { name: "3in1 멀티 고속 충전 케이블", icon: "🐙", basePrice: 15000, stock: false, desc: "C타입, 8핀, 마이크로 5핀을 하나로 통합해 여행이나 외출 시 기기 여러 대를 동시에 충전합니다." },
    { name: "자동 단선 방지 케블라 케이블", icon: "🛡️", basePrice: 16000, stock: true, desc: "방탄복 소재인 아라미드 섬유를 내부에 적용해 3만 회 이상의 굽힘 테스트를 통과한 고내구성 케이블입니다." },
    { name: "60W 보급형 나일론 충전 케이블", icon: "🔌", basePrice: 8900, stock: true, desc: "일상적인 스마트폰 고속 충전과 데이터 동기화에 적합한 가성비 나일론 브레이드 케이블입니다." },
    { name: "차량용 릴타입 자동 감김 케이블", icon: "🚗", basePrice: 13000, stock: true, desc: "필요한 길이만큼 당겨 쓰고 버튼으로 깔끔하게 수납할 수 있어 차량 내부 정리에 유용합니다." },
    { name: "초슬림 플랫 칼국수 충전 케이블", icon: "📏", basePrice: 11000, stock: true, desc: "납작한 플랫 디자인으로 가방 속 엉킴을 방지하고 문틈이나 좁은 틈새 배선에 유리합니다." },
    { name: "애플 MFi 인증 C to 라이트닝", icon: "📱", basePrice: 18000, stock: false, desc: "애플 공식 인증 칩셋을 탑재해 iOS 업데이트 후에도 경고창 없이 안정적인 고속 충전을 보장합니다." }
  ],
  "8k": [
    { name: "HDMI 2.1 8K 60Hz 인증 케이블", icon: "🖥️", basePrice: 25000, stock: true, desc: "48Gbps 초고속 대역폭을 지원하여 8K@60Hz 및 4K@120Hz 고주사율 게이밍 모니터 출력을 완벽 지원합니다." },
    { name: "DP 1.4 8K 고주사율 게이밍 케이블", icon: "🎮", basePrice: 23000, stock: true, desc: "DSC 압축 전송 기술과 G-Sync, FreeSync를 지원하며 24K 금도금 단자로 화면 깜빡임을 차단합니다." },
    { name: "DP 2.1 16K/8K 무손실 프로 케이블", icon: "🚀", basePrice: 39000, stock: true, desc: "차세대 그래픽카드와 전문가용 8K 모니터를 위한 80Gbps 초고대역폭 UHBR20 규격 케이블입니다." },
    { name: "USB4 C to DP 8K 썬더볼트 호환", icon: "💻", basePrice: 29000, stock: false, desc: "맥북 및 고성능 노트북의 C타입 단자에서 외부 8K 모니터로 직접 영상 출력이 가능한 변환 케이블입니다." },
    { name: "광섬유(AOC) 장거리 8K HDMI", icon: "✨", basePrice: 55000, stock: true, desc: "구리선 대신 광섬유 코어를 사용하여 신호 손실이나 전자파 간섭 없이 8K 화질을 그대로 전송합니다." },
    { name: "슬림형 8K HDMI 2.1 유연 케이블", icon: "〰️", basePrice: 21000, stock: true, desc: "기존 두꺼운 8K 케이블의 단점을 개선해 모니터 암 배선 시 유연하게 구부러지는 슬림 외경 설계입니다." },
    { name: "Micro HDMI to HDMI 8K 카메라용", icon: "📷", basePrice: 24000, stock: true, desc: "고해상도 미러리스 카메라와 외부 필드 모니터 연결을 위한 8K 지원 마이크로 HDMI 케이블입니다." },
    { name: "Mini DP to DP 8K 워크스테이션용", icon: "🛠️", basePrice: 22000, stock: false, desc: "전문가용 그래픽 워크스테이션 및 랩탑의 미니 DP 포트를 8K 모니터에 직결하는 고차폐 케이블입니다." },
    { name: "8K 90도 꺾임형 벽걸이 TV 케이블", icon: "📺", basePrice: 26000, stock: true, desc: "벽걸이 TV 후면의 좁은 공간에서도 단자 파손 없이 8K UHD 영상을 연결할 수 있는 꺾임형 설계입니다." }
  ]
};

let currentCategory = 'keyboard';
let selectedProduct = null;
let extraPrice = 0;

function changeCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');

  const labelMap = { keyboard: '키보드용 (연결) 케이블', charger: '충전기용 케이블', '8k': '8K 고해상도 케이블' };
  document.getElementById('categoryLabel').innerText = labelMap[category];
  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  const list = productsData[currentCategory];

  list.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'product-card' + (index === 0 ? ' selected' : '');
    card.innerHTML = `
      <div class="product-icon">${item.icon}</div>
      <div class="product-card-title">${item.name}</div>
    `;
    card.onclick = () => selectProduct(item, card);
    grid.appendChild(card);
  });

  selectProduct(list[0], grid.firstChild);
}

function selectProduct(item, cardElement) {
  selectedProduct = item;
  document.querySelectorAll('.product-card').forEach(c => c.classList.remove('selected'));
  if (cardElement) cardElement.classList.add('selected');

  document.getElementById('productTitle').innerText = item.name;
  document.getElementById('productDesc').innerText = item.desc;

  const stockEl = document.getElementById('productStock');
  const buyBtn = document.getElementById('buyBtn');

  if (item.stock) {
    stockEl.innerText = '재고 있음';
    stockEl.className = 'stock-badge in-stock';
    buyBtn.disabled = false;
    buyBtn.innerText = '장바구니 / 바로 구매하기';
  } else {
    stockEl.innerText = '품절 (재입고 예정)';
    stockEl.className = 'stock-badge out-stock';
    buyBtn.disabled = true;
    buyBtn.innerText = '품절된 상품입니다';
  }
  updatePrice();
}

function selectLength(addPrice, btnElement) {
  extraPrice = addPrice;
  document.querySelectorAll('.length-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  updatePrice();
}

function updatePrice() {
  if (!selectedProduct) return;
  const total = selectedProduct.basePrice + extraPrice;
  document.getElementById('productPrice').innerText = total.toLocaleString() + '원';
}

function orderAlert() {
  alert(`[${selectedProduct.name}] 상품이 장바구니에 담겼습니다.`);
}

function showPromoModal() {
  alert("[CABLE LAB 브랜드 혜택 안내]\n\n1. 신규 가입 시 전 상품 10% 즉시 할인 쿠폰 지급\n2. 3만 원 이상 구매 시 전 지역 무료 배송\n3. 단선 및 접촉 불량 발생 시 1년 무상 1:1 새제품 교환");
}

renderGrid();
