/**
 * 베이킹 레시피 데이터베이스 (Recipes Database) - 50가지 레시피
 * 각 레시피는 고유 ID, 한글명, 영문명, 카테고리, 난이도, 준비시간, 굽는시간, 설명, 기준 수량(yield), 재료 목록, 도구 목록, 단계별 설명 및 베이킹 팁을 포함합니다.
 */

const recipes = [
  {
    id: 'salt-bread',
    name: '소금빵',
    englishName: 'Salt Bread',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 15,
    description: '겉은 바삭하고 속은 쫄깃하며, 짭조름한 소금과 고소한 버터의 풍미가 조화롭게 어우러지는 요즘 가장 핫한 빵입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분', amount: 200, unit: 'g' },
      { name: '박력분', amount: 50, unit: 'g' },
      { name: '설탕', amount: 15, unit: 'g' },
      { name: '소금', amount: 4, unit: 'g' },
      { name: '드라이이스트', amount: 4, unit: 'g' },
      { name: '따뜻한 우유', amount: 90, unit: 'g' },
      { name: '따뜻한 물', amount: 80, unit: 'g' },
      { name: '무염 버터 (반죽용)', amount: 20, unit: 'g' },
      { name: '무염 버터 (충전용)', amount: 60, unit: 'g', note: '10g씩 6개로 길게 잘라 냉장 보관' },
      { name: '펄 솔트 (장식용 굵은 소금)', amount: 5, unit: 'g' }
    ],
    tools: ['믹싱 볼', '오븐', '밀대', '스프레이 분무기', '유심지 또는 유전지', '주방 저울'],
    steps: [
      { step: 1, title: '반죽 및 버터 넣기', description: '볼에 강력분, 박력분, 설탕, 소금, 이스트를 서로 닿지 않게 넣고 섞은 후 따뜻한 우유와 물을 부어 한 덩어리로 뭉칩니다. 날가루가 없어지면 버터(20g)를 넣고 표면이 매끄러워질 때까지 치대어 반죽합니다.', time: 15 },
      { step: 2, title: '1차 발효', description: '완성된 반죽을 매끄럽게 둥글려 볼에 담고, 랩을 씌워 따뜻한 곳(28~30°C)에서 약 2배 크기가 될 때까지 발효시킵니다.', time: 50 },
      { step: 3, title: '분할 및 휴지', description: '발효 완료된 반죽의 가스를 가볍게 빼준 뒤 6등분(약 75g씩)으로 나누어 물방울 모양으로 둥글려 줍니다. 랩을 덮고 실온에서 휴지시킵니다.', time: 15 },
      { step: 4, title: '성형하기', description: '물방울 모양 반죽의 넓은 부분을 밀대로 밀어 길쭉한 삼각형 모양(길이 약 30cm)으로 늘려 줍니다. 넓은 쪽에 냉장고에서 꺼낸 차가운 충전용 버터(10g)를 올리고 아래로 돌돌 말아 끝부분을 꼼꼼히 꼬집어 마무리합니다.', time: 15 },
      { step: 5, title: '2차 발효', description: '오븐 팬에 간격을 두어 팬닝한 뒤, 따뜻하고 습도가 높은 곳(35°C 내외)에서 부피가 약 1.8배로 커질 때까지 발효합니다.', time: 40 },
      { step: 6, title: '소금 뿌리기 및 굽기', description: '발효가 끝난 반죽 표면에 분무기로 물을 충분히 뿌려주고, 위에 펄 솔트를 소량씩 얹어 줍니다. 200°C로 예열된 오븐에서 노릇해질 때까지 구워냅니다.', time: 15 }
    ],
    tips: [
      '충전용 버터가 녹으면 성형 시 흘러나오므로 무조건 차가운 버터를 사용해야 합니다.',
      '오븐에 넣기 직전 표면에 분무기로 뿌리는 물은 껍질을 바삭하게 만드는 스팀 효과를 줍니다.',
      '갓 구운 소금빵을 식힘망에 살짝 식힌 후 먹으면 버터 동굴의 고소함과 바삭함이 배가 됩니다.'
    ]
  },
  {
    id: 'chocolate-chip-cookie',
    name: '클래식 초코칩 쿠키',
    englishName: 'Classic Chocolate Chip Cookie',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 45,
    bakeTime: 12,
    description: '겉은 바삭하고 속은 쫀득한(겉바속촉) 식감에, 달콤한 초콜릿 칩이 듬뿍 박혀 우유와 환상적인 궁합을 자랑하는 쿠키입니다.',
    yield: 12,
    ingredients: [
      { name: '무염 버터 (상온)', amount: 110, unit: 'g' },
      { name: '황설탕', amount: 80, unit: 'g', note: '쫀득한 식감을 더해줍니다' },
      { name: '백설탕', amount: 50, unit: 'g', note: '바삭한 식감을 더해줍니다' },
      { name: '달걀 (상온)', amount: 1, unit: '개' },
      { name: '바닐라 익스트랙', amount: 4, unit: 'g' },
      { name: '중력분', amount: 190, unit: 'g' },
      { name: '베이킹소다', amount: 3, unit: 'g' },
      { name: '소금', amount: 2, unit: 'g' },
      { name: '초코칩 (다크 또는 밀크)', amount: 150, unit: 'g' }
    ],
    tools: ['거품기 또는 핸드믹서', '볼', '실리콘 주걱', '아이스크림 스쿱 또는 숟가락', '오븐 팬', '유전지'],
    steps: [
      { step: 1, title: '버터 크림화 및 설탕 섞기', description: '상온에 두어 말랑해진 무염 버터를 부드럽게 풀고, 황설탕과 백설탕, 소금을 넣어 서걱거림이 줄어들 때까지 거품기로 믹싱합니다.', time: 5 },
      { step: 2, title: '달걀 및 바닐라 혼합', description: '달걀을 풀어 2~3번에 나누어 넣어가며 버터와 분리되지 않도록 빠르게 휘핑합니다. 바닐라 익스트랙도 함께 넣어 계란 비린내를 잡습니다.', time: 5 },
      { step: 3, title: '가루류 체 쳐 넣기', description: '중력분과 베이킹소다를 함께 체 쳐서 버터 반죽에 넣습니다. 주걱을 세워 자르듯이(우물 정# 모양) 섞어 날가루가 약간 보일 때 멈춥니다.', time: 5 },
      { step: 4, title: '초코칩 섞기 및 냉장 휴지', description: '초코칩의 80%를 반죽에 넣고 가볍게 섞어 한 덩어리로 만듭니다. 반죽을 비닐에 감싸 냉장고에서 최소 30분간 휴지시켜 풍미를 살리고 반죽을 단단하게 만듭니다.', time: 30 },
      { step: 5, title: '팬닝 및 굽기', description: '휴지가 끝난 반죽을 약 35~40g씩 떼어 둥글린 뒤 오븐 팬에 넉넉한 간격을 두고 배치합니다. 남은 초코칩을 위에 콕콕 박아주고, 170°C로 예열된 오븐에서 테두리가 노릇해질 때까지 굽습니다.', time: 12 },
      { step: 6, title: '식히기', description: '오븐에서 나온 직후에는 쿠키가 매우 부드러우므로 팬 위에서 5분간 굳힌 후, 식힘망으로 옮겨 완전히 식힙니다.', time: 15 }
    ],
    tips: [
      '황설탕 비중이 높을수록 쫀득하고 수분감 있는 뉴욕 스타일 르뱅 쿠키 느낌을 낼 수 있습니다.',
      '달걀과 버터는 반드시 상온 상태여야 휘핑할 때 분리 현상이 생기지 않습니다.',
      '구워진 직후 바로 만지면 으스러질 수 있으니 한 김 식은 후 이동해 주세요.'
    ]
  },
  {
    id: 'egg-tart',
    name: '포르투갈식 에그타르트',
    englishName: 'Portuguese Egg Tart',
    category: 'dessert',
    difficulty: '어려움',
    prepTime: 90,
    bakeTime: 20,
    description: '결이 겹겹이 살아있는 바삭한 페이스트리 타르트 쉘에 부드럽고 달콤하며 윗면이 그을린 커스터드 크림이 가득 찬 천상의 맛 디저트입니다.',
    yield: 8,
    ingredients: [
      { name: '박력분 (타르트지)', amount: 150, unit: 'g' },
      { name: '차가운 무염 버터 (타르트지용)', amount: 110, unit: 'g' },
      { name: '차가운 물', amount: 60, unit: 'g' },
      { name: '설탕 (타르트지용)', amount: 5, unit: 'g' },
      { name: '소금 (타르트지용)', amount: 2, unit: 'g' },
      { name: '노른자 (필링)', amount: 4, unit: '개' },
      { name: '생크림 (필링)', amount: 140, unit: 'g' },
      { name: '우유 (필링)', amount: 100, unit: 'g' },
      { name: '설탕 (필링용)', amount: 55, unit: 'g' },
      { name: '바닐라 익스트랙 또는 빈', amount: 5, unit: 'g' }
    ],
    tools: ['밀대', '머핀틀 또는 에그타르트틀', '냄비', '체망', '스크래퍼', '오븐'],
    steps: [
      { step: 1, title: '도우 반죽 만들기', description: '볼에 박력분을 체 쳐두고 차가운 버터를 조각내어 올립니다. 스크래퍼로 버터를 콩알 크기 이하로 잘게 다지며 밀가루 코팅을 입힙니다. 소금과 설탕을 녹인 차가운 물을 붓고 한 덩어리로 뭉쳐 냉장 휴지합니다.', time: 30 },
      { step: 2, title: '결 만들기 (3절 접기)', description: '도우를 밀대로 길게 밀고 3단으로 접어줍니다. 이 과정을 2~3회 반복하여 냉장고에 다시 30분 동안 휴지시켜 밀푀유 같은 바삭한 결을 만들어 줍니다.', time: 40 },
      { step: 3, title: '커스터드 필링 제조', description: '냄비에 우유, 생크림, 설탕을 넣고 설탕이 녹을 정도로만 따뜻하게 데웁니다. 볼에 계란 노른자와 바닐라를 풀고 데운 우유 혼합액을 천천히 부으며 섞은 후, 체에 곱게 걸러 식혀 둡니다.', time: 15 },
      { step: 4, title: '성형 및 틀 안착', description: '휴지된 도우를 두께 2~3mm로 민 후 롤처럼 돌돌 말아 8등분으로 썰어냅니다. 썰어낸 도우 단면이 위로 오게 타르트 틀에 넣고, 손가락 끝으로 꾹꾹 눌러 컵 모양으로 얇고 고르게 펼쳐 줍니다.', time: 20 },
      { step: 5, title: '필링 채우기 및 굽기', description: '타르트지 안에 완성된 필링을 80~90% 정도 채워 줍니다. 220°C로 아주 높게 예열된 오븐에 넣고 겉면이 군데군데 노릇하고 검게 그을릴 때까지 구워냅니다.', time: 20 }
    ],
    tips: [
      '포르투갈식 타르트의 바삭한 식감은 높은 오븐 온도(220~230°C)에서 구워질 때 완성됩니다.',
      '타르트지 반죽을 만들 때는 손의 온도로 버터가 녹지 않도록 스크래퍼나 차가운 도구를 사용해 신속하게 진행해야 합니다.',
      '필링 윗면의 검게 그을린 자국(캐러멜화)은 타지 않은 정상이므로 안심하고 즐기셔도 됩니다.'
    ]
  },
  {
    id: 'financier',
    name: '클래식 휘낭시에',
    englishName: 'Classic Financier',
    category: 'cookie',
    difficulty: '보통',
    prepTime: 50,
    bakeTime: 13,
    description: '프랑스어로 금전가/자산가를 뜻하며 금괴 모양을 닮은 구움과자입니다. 버터를 태워 만드는 태운 버터(Beurre Noisette) 기법으로 헤이즐넛 향과 겉바속촉 쫀득함이 일품입니다.',
    yield: 6,
    ingredients: [
      { name: '달걀 흰자', amount: 75, unit: 'g', note: '약 2.5개 분량' },
      { name: '설탕', amount: 70, unit: 'g' },
      { name: '꿀 또는 물엿', amount: 15, unit: 'g' },
      { name: '아몬드 가루', amount: 35, unit: 'g', note: '고소한 맛의 핵심' },
      { name: '중력분 또는 박력분', amount: 30, unit: 'g' },
      { name: '무염 버터 (태울 용도)', amount: 85, unit: 'g' },
      { name: '소금', amount: 1, unit: 'g' }
    ],
    tools: ['편수 냄비', '거품기', '볼', '휘낭시에 팬', '짤주머니', '체망'],
    steps: [
      { step: 1, title: '버터 태우기 (헤이즐넛 버터)', description: '냄비에 무염 버터를 담고 중불에 올립니다. 버터가 녹고 끓으면서 갈색 침전물이 생기며 고소한 풍미가 올라올 때까지 태웁니다. 원하는 헤이즐넛 색상이 되면 바로 얼음물에 냄비 바닥을 대어 열을 식히고, 체에 걸러 55°C 내외로 따뜻하게 둡니다.', time: 10 },
      { step: 2, title: '흰자 거품 올리기 및 단맛 섞기', description: '볼에 달걀 흰자를 넣고 멍울을 가볍게 푼 다음, 설탕, 꿀, 소금을 넣어 잔거품이 보글보글 일어날 정도로만 섞어 줍니다. (머랭을 올릴 필요는 없습니다)', time: 5 },
      { step: 3, title: '가루류 체 쳐 섞기', description: '아몬드 가루와 밀가루를 볼에 대고 체 쳐서 넣습니다. 흰자 반죽에 날가루가 보이지 않을 때까지 거품기로 부드럽게 섞어 줍니다.', time: 5 },
      { step: 4, title: '태운 버터 혼합 및 휴지', description: '따뜻하게 식힌 태운 버터(약 50~55°C)를 반죽에 2~3회 나누어 넣으며 거품기로 섞어 유화시킵니다. 볼을 랩으로 덮어 냉장고에서 최소 1시간에서 반나절 정도 휴지시킵니다.', time: 60 },
      { step: 5, title: '팬닝 및 굽기', description: '휘낭시에 틀에 녹인 버터(분량 외)를 얇게 바릅니다. 휴지된 반죽을 꺼내 주걱으로 가볍게 풀어준 뒤 짤주머니를 이용해 팬에 80% 정도 담습니다. 200°C 예열된 오븐에서 5분 구운 뒤, 180°C로 낮춰 7~8분간 더 굽습니다.', time: 13 }
    ],
    tips: [
      '버터를 태울 때 갈색 찌꺼기가 과도하게 들어가지 않도록 촘촘한 체나 면포로 잘 걸러주어야 깔끔한 맛이 납니다.',
      '팬닝 전에 팬에 버터칠을 꼼꼼히 해야 다 구워진 뒤 모양이 찌그러지지 않고 잘 분리됩니다.',
      '식힌 당일은 겉바속촉 식감이며, 밀봉하여 하루 지나 먹으면 촉촉하고 묵직한 쫀득함을 느낄 수 있습니다.'
    ]
  },
  {
    id: 'scone',
    name: '영국식 플레인 스콘',
    englishName: 'British Plain Scone',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 40,
    bakeTime: 18,
    description: '겉은 투박하고 바삭하며 속은 퍽퍽하면서도 부드러워 잼과 클로티드 크림을 곁들여 홍차와 함께 즐기는 전통 스콘입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분 또는 중력분', amount: 250, unit: 'g' },
      { name: '베이킹파우더', amount: 8, unit: 'g', note: '높이 부풀리는 역할' },
      { name: '설탕', amount: 40, unit: 'g' },
      { name: '소금', amount: 2, unit: 'g' },
      { name: '차가운 무염 버터', amount: 60, unit: 'g' },
      { name: '차가운 우유', amount: 90, unit: 'g' },
      { name: '차가운 달걀', amount: 1, unit: '개', note: '계란물용 약간 남겨두기' }
    ],
    tools: ['볼', '체', '스크래퍼 또는 포크', '밀대', '원형 쿠키커터 (선택)', '붓'],
    steps: [
      { step: 1, title: '가루 믹스 및 버터 다지기', description: '볼에 밀가루, 베이킹파우더, 설탕, 소금을 함께 체 쳐 담습니다. 냉장고에서 갓 꺼낸 단단하고 차가운 버터를 넣고 스크래퍼나 도구를 이용해 쌀알 크기가 될 때까지 잘게 쪼개어 가루와 섞습니다.', time: 10 },
      { step: 2, title: '액체류 섞기 및 뭉치기', description: '차가운 우유와 풀어둔 달걀을 섞은 액체(계란물용 1큰술 제외)를 가루 볼의 가운데 우물처럼 파서 붓습니다. 주걱으로 가볍게 격자 모양을 그리듯 섞어가며 날가루가 약간 남아있을 때 손으로 대강 뭉칩니다.', time: 5 },
      { step: 3, title: '밀어 펴기 및 접기 (결 작업)', description: '반죽을 작업대에 올려 반으로 자르고 겹쳐서 누르는 접기 과정을 3번 반복하여 스콘 특유의 결을 만들어 줍니다. 두께 약 2.5cm의 둥글거나 네모난 모양으로 잡아 랩으로 싼 후 냉장고에 보관합니다.', time: 30 },
      { step: 4, title: '컷팅 및 팬닝', description: '꺼낸 반죽을 칼로 피자 모양처럼 6등분하거나 쿠키커터로 찍어 냅니다. 오븐 팬 위에 적당한 간격을 두고 배치합니다.', time: 5 },
      { step: 5, title: '계란물 바르기 및 굽기', description: '스콘 반죽 윗면에 남겨둔 달걀물을 얇고 고르게 붓으로 발라 줍니다. 180°C로 예열된 오븐에서 노릇노릇하고 먹음직스러운 황금빛 갈색이 돌 때까지 구워냅니다.', time: 18 }
    ],
    tips: [
      '스콘 반죽을 치대면 글루텐이 형성되어 질겨지므로, 대충 뭉친다는 느낌으로 결만 접어주어야 포슬포슬한 질감이 살아납니다.',
      '구울 때 위로 높게 부풀어 오르게 하려면 옆면은 칼이나 커터로 깔끔하게 단면이 생기게 썰어주어야 좋습니다.'
    ]
  },
  {
    id: 'basque-cheesecake',
    name: '바스크 치즈케이크',
    englishName: 'Basque Cheesecake',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 20,
    bakeTime: 25,
    description: '스페인 바스크 지역에서 유래된 케이크로, 높은 온도에서 윗면을 태우듯 그을려 캐러멜 맛이 나며 속은 푸딩처럼 촉촉하고 크리미한 매혹적인 치즈케이크입니다.',
    yield: 1,
    ingredients: [
      { name: '크림치즈 (상온)', amount: 350, unit: 'g' },
      { name: '설탕', amount: 90, unit: 'g' },
      { name: '달걀 (상온)', amount: 3, unit: '개' },
      { name: '동물성 생크림 (상온)', amount: 170, unit: 'g' },
      { name: '옥수수전분 또는 박력분', amount: 15, unit: 'g' },
      { name: '바닐라 익스트랙', amount: 4, unit: 'g' }
    ],
    tools: ['볼', '거품기', '원형 케이크 틀 1호 (지름 15cm)', '종이 호일', '체망'],
    steps: [
      { step: 1, title: '재료 준비 및 틀 세팅', description: '케이크 틀보다 크게 자른 유전지(종이 호일)를 구겨서 틀 안에 자연스럽게 밀착되도록 깔아줍니다. 오븐은 220°C~230°C로 예열해 둡니다.', time: 5 },
      { step: 2, title: '크림치즈 풀기 및 설탕 섞기', description: '볼에 상온의 말랑말랑한 크림치즈를 부드러운 마요네즈 상태가 될 때까지 거품기로 충분히 풀어줍니다. 설탕을 넣고 서걱거림이 없고 덩어리가 지지 않도록 골고루 섞어줍니다.', time: 5 },
      { step: 3, title: '달걀 나누어 섞기', description: '풀어놓은 달걀을 3번에 나누어 부으면서 섞습니다. 한꺼번에 넣으면 재료가 겉돌거나 분리될 수 있으니 충분히 믹싱하여 완벽하게 흡수시킵니다. 바닐라 익스트랙도 이때 함께 섞어줍니다.', time: 5 },
      { step: 4, title: '생크림 및 전분 추가', description: '상온의 생크림을 졸졸 따라 부으며 거품기로 고루 섞은 다음, 전분(또는 박력분)을 체 쳐 넣고 가루 뭉침이 없도록 주걱으로 부드럽게 정리합니다. 기포를 빼기 위해 체망에 한 번 걸러주면 더욱 매끄럽습니다.', time: 5 },
      { step: 5, title: '굽기 및 안정화(식히기)', description: '준비된 틀에 반죽을 높은 곳에서 낙하시키며 붓고, 바닥에 탁탁 2~3회 내리쳐 기포를 뺍니다. 220°C 오븐에서 윗면이 짙은 갈색으로 탄 것처럼 보일 때까지 굽습니다. 오븐에서 나온 직후에는 매우 흔들거리므로 실온에서 완전히 식힌 후 냉장고에 넣어 반나절 굳힙니다.', time: 25 }
    ],
    tips: [
      '모든 재료(크림치즈, 달걀, 생크림)는 차가우면 뭉치고 덩어리지므로 반드시 만들기 최소 1시간 전에 상온에 꺼내두어야 합니다.',
      '오븐에서 구운 후 틀째로 충분히 한 김 식힌 뒤, 냉장고에서 최소 6시간 이상 충분히 차갑게 숙성시켜야 진하고 쫀득한 맛과 질감이 완성됩니다.'
    ]
  },
  {
    id: 'soboro-bread',
    name: '추억의 소보로빵',
    englishName: 'Soboro Bread',
    category: 'bread',
    difficulty: '보통',
    prepTime: 150,
    bakeTime: 15,
    description: '겉에는 땅콩버터향이 은은하게 풍기는 고소한 소보로 크럼블이 한가득 붙어 있고 속은 촉촉한 한국 베이커리의 클래식 빵입니다.',
    yield: 8,
    ingredients: [
      { name: '강력분 (빵반죽)', amount: 250, unit: 'g' },
      { name: '설탕 (빵반죽용)', amount: 35, unit: 'g' },
      { name: '소금 (빵반죽용)', amount: 4, unit: 'g' },
      { name: '드라이이스트', amount: 5, unit: 'g' },
      { name: '따뜻한 우유', amount: 130, unit: 'g' },
      { name: '달걀 (반죽용)', amount: 1, unit: '개' },
      { name: '무염 버터 (반죽용)', amount: 30, unit: 'g' },
      { name: '박력분 (소보로)', amount: 120, unit: 'g' },
      { name: '설탕 (소보로용)', amount: 60, unit: 'g' },
      { name: '땅콩버터 (소보로용)', amount: 25, unit: 'g' },
      { name: '무염 버터 (소보로용)', amount: 40, unit: 'g' },
      { name: '베이킹파우더', amount: 2, unit: 'g' },
      { name: '물엿', amount: 10, unit: 'g' }
    ],
    tools: ['믹싱 볼', '오븐', '체망', '주방 저울', '스크래퍼', '붓 또는 물 그릇'],
    steps: [
      { step: 1, title: '빵 반죽 및 1차 발효', description: '빵반죽 재료들을 모아 한 덩어리로 뭉치고 버터(30g)를 더해 표면이 매끈해지도록 반죽을 힘껏 치댑니다. 둥글려서 실온에서 2배 크기로 1차 발효합니다.', time: 65 },
      { step: 2, title: '소보로 가루 만들기', description: '볼에 땅콩버터, 버터(40g), 물엿, 설탕을 크림화한 뒤 박력분과 베이킹파우더를 체 쳐 넣고 스크래퍼로 자르듯 섞어 보슬보슬한 크럼블을 만듭니다.', time: 15 },
      { step: 3, title: '반죽 둥글리기 및 휴지', description: '발효 완료된 반죽의 가스를 가볍게 빼고 8등분(약 60g씩)하여 둥글린 뒤 15분간 실온 휴지합니다.', time: 15 },
      { step: 4, title: '소보로 묻히기', description: '휴지한 반죽 윗면에 물을 살짝 묻힌 다음 소보로 크럼블 더미에 대고 손바닥으로 꾹 눌러 크럼블이 가득 달라붙게 성형합니다.', time: 15 },
      { step: 5, title: '2차 발효 및 굽기', description: '팬에 담아 부피가 1.5배가 되도록 40분간 2차 발효하고, 180°C 예열 오븐에서 약 15분간 노릇하게 구워냅니다.', time: 55 }
    ],
    tips: [
      '소보로 크럼블을 만들 때 손으로 쥐어짜듯 치대면 뭉쳐서 떡이 되므로 주걱 날을 세워 가볍게 흩뿌려야 합니다.',
      '크럼블 반죽을 냉동실에 잠시 넣어 두었다 사용하면 오븐 속에서 더 바삭한 질감이 완성됩니다.'
    ]
  },
  {
    id: 'croissant',
    name: '프랑스 정통 크루아상',
    englishName: 'French Classic Croissant',
    category: 'bread',
    difficulty: '어려움',
    prepTime: 180,
    bakeTime: 20,
    description: '겉은 바삭하고 속은 페이스트리 결이 겹겹이 찢어지는 프랑스 아침 식사의 상징적인 빵입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분', amount: 200, unit: 'g' },
      { name: '박력분', amount: 50, unit: 'g' },
      { name: '설탕', amount: 30, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '인스턴트 이스트', amount: 5, unit: 'g' },
      { name: '차가운 물', amount: 130, unit: 'g' },
      { name: '무염 버터 (반죽용)', amount: 20, unit: 'g' },
      { name: '롤인 버터 (결 생성용)', amount: 125, unit: 'g' },
      { name: '달걀 노른자', amount: 1, unit: '개' }
    ],
    tools: ['밀대', '오븐', '피자 커터', '유심지'],
    steps: [
      { step: 1, title: '반죽 믹싱 및 1차 휴지', description: '밀가루, 이스트, 물, 설탕, 소금을 섞고 버터(20g)를 더해 가볍게 믹싱한 뒤 네모나게 밀어 냉동고에 30분 보관합니다.', time: 35 },
      { step: 2, title: '결용 버터 판 성형', description: '충전용 롤인 버터를 종이호일 사이에 두고 두드려 가로세로 15cm의 일정한 정사각형 두께 판으로 만듭니다.', time: 15 },
      { step: 3, title: '버터 싸기 및 3절 접기', description: '냉동 반죽을 밀어 버터를 넣고 사방에서 포장하듯 감쌉니다. 길이 45cm로 길게 늘여 밀어준 뒤 3등분으로 겹쳐 접어 다시 냉동 휴지합니다. 이 접기를 총 3회 반복합니다.', time: 100 },
      { step: 4, title: '재단 및 성형', description: '두께 3mm로 얇게 민 반죽을 이등변 삼각형으로 자른 후 아래서부터 돌돌 밀어 크루아상 뿔 형태를 만듭니다.', time: 20 },
      { step: 5, title: '2차 발효 및 굽기', description: '28°C 내외에서 2배로 부풀 때까지 2시간 발효한 뒤 계란물을 얇게 바르고 200°C 예열 오븐에서 18~20분간 구워냅니다.', time: 140 }
    ],
    tips: [
      '밀 때 버터가 녹지 않도록 작업장의 온도는 시원하게, 반죽은 틈틈이 차갑게 식혀가며 진행해 주세요.'
    ]
  },
  {
    id: 'focaccia',
    name: '이탈리안 로즈마리 포카치아',
    englishName: 'Italian Rosemary Focaccia',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 25,
    description: '올리브 오일과 바삭한 허브 로즈마리, 소금 토핑이 조화롭게 어우러지는 촉촉하고 부드러운 이탈리아 식사 빵입니다.',
    yield: 4,
    ingredients: [
      { name: '강력분', amount: 300, unit: 'g' },
      { name: '드라이이스트', amount: 5, unit: 'g' },
      { name: '소금', amount: 6, unit: 'g' },
      { name: '미지근한 물', amount: 220, unit: 'g' },
      { name: '올리브 오일', amount: 40, unit: 'g' },
      { name: '방울토마토', amount: 8, unit: '개' },
      { name: '블랙 올리브 슬라이스', amount: 15, unit: 'g' },
      { name: '로즈마리', amount: 2, unit: '줄기' }
    ],
    tools: ['볼', '사각 틀', '오븐'],
    steps: [
      { step: 1, title: '반죽 배합', description: '밀가루, 이스트, 소금에 따뜻한 물과 올리브오일 15g을 붓고 글루텐이 가볍게 생길 때까지 반죽 후 1시간 1차 발효합니다.', time: 70 },
      { step: 2, title: '팬닝 및 2차 발효', description: '오일에 코팅한 오븐 틀에 반죽을 깔고 손바닥으로 펼쳐 준 뒤 30분 동안 2차 발효를 합니다.', time: 35 },
      { step: 3, title: '딤플 및 구워내기', description: '손끝에 올리브유를 묻혀 구멍을 꾹꾹 내고 토마토, 올리브, 로즈마리를 구멍 사이에 채웁니다. 오일과 굵은 소금을 뿌리고 200°C에서 25분 굽습니다.', time: 40 }
    ],
    tips: [
      '엑스트라 버진 등급의 고급 올리브 오일을 듬뿍 둘러주면 풍미와 촉촉함이 배가 됩니다.'
    ]
  },
  {
    id: 'macaron',
    name: '프렌치 마카롱',
    englishName: 'French Sweet Macaron',
    category: 'cookie',
    difficulty: '어려움',
    prepTime: 60,
    bakeTime: 15,
    description: '고운 색상의 바삭쫀득한 꼬끄와 그 사이를 부드러운 필링으로 가득 채운 화려하고 매혹적인 프랑스 구움과자입니다.',
    yield: 12,
    ingredients: [
      { name: '아몬드 가루', amount: 75, unit: 'g' },
      { name: '슈가파우더', amount: 70, unit: 'g' },
      { name: '달걀 흰자', amount: 60, unit: 'g' },
      { name: '설탕', amount: 50, unit: 'g' },
      { name: '초콜릿 가나슈 필링', amount: 180, unit: 'g' }
    ],
    tools: ['거품기', '짤주머니', '테플론 시트', '오븐'],
    steps: [
      { step: 1, title: '머랭 및 가루 혼합', description: '달걀흰자에 설탕을 나눠 넣으며 뾰족한 프렌치 머랭을 치고, 체 쳐둔 아몬드가루와 슈가파우더를 가볍게 섞습니다.', time: 15 },
      { step: 2, title: '마카로나주 작업', description: '볼 벽면에 주걱으로 반죽을 문질러 기포를 빼는 마카로나주 작업을 합니다. 반죽이 계단 모양으로 매끄럽게 흐르면 멈춥니다.', time: 10 },
      { step: 3, title: '팬닝 및 말리기', description: '시트 위에 3.5cm 원형으로 동그랗게 짜준 뒤 실온에서 겉 표면이 묻어나지 않도록 약 40분 건조시킵니다.', time: 50 },
      { step: 4, title: '굽기 및 샌딩', description: '150°C 예열 오븐에서 13~15분 굽고식힌 꼬끄 사이에 짜기 편한 농도의 가나슈를 짜서 붙여줍니다.', time: 35 }
    ],
    tips: [
      '비 오는 날처럼 습도가 높은 날에는 표면이 마르지 않으므로 건조 시 실내 제습기를 켜 주는 것이 좋습니다.'
    ]
  },
  {
    id: 'cinnamon-roll',
    name: '미국식 시나몬롤',
    englishName: 'American Cinnamon Rolls',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 22,
    description: '폭신폭신한 빵 속에 달콤한 흑설탕과 은은한 시나몬 필링이 들어있고, 사르르 녹는 달콤한 크림치즈 아이싱을 듬뿍 끼얹은 롤빵입니다.',
    yield: 9,
    ingredients: [
      { name: '강력분', amount: 280, unit: 'g' },
      { name: '설탕', amount: 35, unit: 'g' },
      { name: '소금', amount: 4, unit: 'g' },
      { name: '드라이이스트', amount: 5, unit: 'g' },
      { name: '따뜻한 우유', amount: 140, unit: 'g' },
      { name: '달걀', amount: 1, unit: '개' },
      { name: '무염 버터 (반죽용)', amount: 40, unit: 'g' },
      { name: '흑설탕 (필링용)', amount: 70, unit: 'g' },
      { name: '시나몬 가루', amount: 6, unit: 'g' },
      { name: '크림치즈 아이싱', amount: 100, unit: 'g' }
    ],
    tools: ['밀대', '틀', '실 또는 칼', '오븐'],
    steps: [
      { step: 1, title: '반죽 배합 및 발효', description: '우유, 달걀, 밀가루, 이스트 등을 한데 모으고 버터를 더해 10분간 세게 반죽하고 1시간 따뜻한 곳에서 1차 발효합니다.', time: 70 },
      { step: 2, title: '필링 바르기', description: '기포를 빼고 밀대로 가로세로 30x40cm 직사각형으로 넓게 민 뒤 녹인 버터를 바르고 시나몬 흑설탕을 꼼꼼히 뿌려줍니다.', time: 20 },
      { step: 3, title: '말기 및 오븐 굽기', description: '단단히 돌돌 말아 끝을 꼬집어 이음새를 막고 실이나 칼로 9등분 썰어 2차 발효 40분 뒤 180°C 오븐에서 22분 구워냅니다.', time: 77 },
      { step: 4, title: '아이싱 데코', description: '갓 구워 한 김만 식힌 시나몬롤 위에 부드럽게 섞어 둔 크림치즈 아이싱을 풍성하게 얹어 마감합니다.', time: 10 }
    ],
    tips: [
      '치실이나 두꺼운 바느질용 실을 반죽 밑에 둘러 교차시켜 썰면 찌그러지지 않고 단면이 깔끔해집니다.'
    ]
  },
  {
    id: 'pretzel',
    name: '독일식 브레첼',
    englishName: 'German Traditional Brezel',
    category: 'bread',
    difficulty: '어려움',
    prepTime: 90,
    bakeTime: 15,
    description: '특유의 독특한 하트 모양 매듭 구조와 풍미 있는 짙은 구색 껍질, 거친 소금 알갱이가 조화를 이루는 독일의 아침 빵입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '따뜻한 물', amount: 140, unit: 'g' },
      { name: '무염 버터', amount: 20, unit: 'g' },
      { name: '설탕', amount: 10, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '이스트', amount: 4, unit: 'g' },
      { name: '식용 베이킹소다', amount: 30, unit: 'g' },
      { name: '프레첼 굵은 소금', amount: 4, unit: 'g' }
    ],
    tools: ['건지개', '냄비', '면도칼', '오븐'],
    steps: [
      { step: 1, title: '반죽 및 성형', description: '밀가루, 설탕, 소금, 버터, 물, 이스트를 섞어 반죽한 뒤 30분간 짧게 발효합니다. 6등분하여 길쭉한 50cm 밧줄 형태로 밀어냅니다.', time: 45 },
      { step: 2, title: '리본 매듭 모양 만들기', description: '양 끝을 잡고 U자에서 위로 2바퀴 꼬아 아래 두툼한 중앙 바닥면에 단단히 눌러 하트 리본 모양을 만들고 냉동실에 20분간 얼려 단단하게 굳힙니다.', time: 35 },
      { step: 3, title: '소다 목욕 및 칼집내기', description: '따뜻하게 푼 소다 물에 반죽을 넣어 6초간 데쳐 꺼낸 뒤 칼집을 깊게 스윽 내어 굵은 소금을 올립니다.', time: 15 },
      { step: 4, title: '오븐 굽기', description: '200°C 예열된 오븐에서 표면이 짙은 에스프레소 갈색빛이 날 때까지 15분간 구워 완성합니다.', time: 15 }
    ],
    tips: [
      '소다수 침지 처리가 오븐에서 구워질 때 특유의 바삭하고 독특한 구운 껍질 풍미를 만들어 주는 핵심 과학 원리입니다.'
    ]
  },
  {
    id: 'pineapple-cake',
    name: '대만 펑리수',
    englishName: 'Taiwanese Pineapple Cake',
    category: 'cookie',
    difficulty: '보통',
    prepTime: 90,
    bakeTime: 20,
    description: '버터와 분유의 깊은 풍미를 지닌 사르르 부서지는 쿠키 속에 새콤달콤 쫀득한 파인애플 잼을 한가득 품은 대만 전통 과자입니다.',
    yield: 10,
    ingredients: [
      { name: '파인애플 통조림 과육', amount: 400, unit: 'g' },
      { name: '설탕 (잼용)', amount: 80, unit: 'g' },
      { name: '올리고당', amount: 30, unit: 'g' },
      { name: '무염 버터 (상온)', amount: 100, unit: 'g' },
      { name: '슈가파우더', amount: 35, unit: 'g' },
      { name: '달걀 노른자', amount: 1.5, unit: '개' },
      { name: '박력분', amount: 130, unit: 'g' },
      { name: '아몬드가루', amount: 25, unit: 'g' },
      { name: '탈지분유', amount: 15, unit: 'g' }
    ],
    tools: ['블렌더', '냄비', '펑리수 몰드', '오븐'],
    steps: [
      { step: 1, title: '파인애플 잼 졸이기', description: '간 파인애플에 설탕과 올리고당을 넣어 수분이 아예 없고 갈색 끈기가 충만할 때까지 냄비에서 단단히 졸인 뒤 식혀 10등분합니다.', time: 40 },
      { step: 2, title: '쿠키 도우 반죽', description: '상온 버터, 소금, 슈가파우더를 크림화하고 노른자를 섞습니다. 체 친 박력분, 아몬드가루, 분유를 주걱으로 섞어 한 덩어리로 30분 냉장 휴지합니다.', time: 40 },
      { step: 3, title: '소 싸고 모양 잡기', description: '휴지한 도우를 25g씩 나눠 납작하게 편 뒤 파인애플 잼(15g)을 감싸 둥글립니다. 펑리수 사각 틀 안에 넣어 모양에 맞춰 누릅니다.', time: 20 },
      { step: 4, title: '오븐 굽기', description: '170°C 예열 오븐에서 사각틀이 씌워진 채로 10분 굽고 전체를 조심히 뒤집어 8~10분 더 굽습니다.', time: 20 }
    ],
    tips: [
      '파인애플 잼이 묽으면 구울 때 빵 겉면을 뚫고 끓어넘치므로 찰흙 수준으로 단단하게 수분을 날려 조려야 합니다.'
    ]
  },
  {
    id: 'melon-bread',
    name: '일본식 바삭 메론빵',
    englishName: 'Japanese Sweet Melon Pan',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 15,
    description: '달콤하고 단단한 설탕 코팅 격자 쿠키 도우 지붕이 속의 한결같이 촉촉하고 보드라운 빵 반죽을 머금은 귀여운 모양의 멜론빵입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분 (빵반죽)', amount: 200, unit: 'g' },
      { name: '설탕 (빵반죽용)', amount: 25, unit: 'g' },
      { name: '따뜻한 물', amount: 110, unit: 'g' },
      { name: '이스트', amount: 4, unit: 'g' },
      { name: '무염 버터 (빵반죽용)', amount: 20, unit: 'g' },
      { name: '박력분 (쿠키피)', amount: 100, unit: 'g' },
      { name: '무염 버터 (쿠키용)', amount: 30, unit: 'g' },
      { name: '설탕 (쿠키용)', amount: 40, unit: 'g' },
      { name: '달걀', amount: 25, unit: 'g' }
    ],
    tools: ['스크래퍼', '접시', '오븐'],
    steps: [
      { step: 1, title: '빵 반죽 및 1차 발효', description: '빵반죽 재료를 믹싱하여 버터와 함께 치대 매끄러운 막이 날 때까지 반죽하고 1시간 발효시킵니다.', time: 70 },
      { step: 2, title: '멜론 쿠키 껍질 제조', description: '쿠키용 버터와 설탕, 계란을 섞은 다음 박력분을 넣고 뭉쳐 30분 냉장고에 보관합니다.', time: 35 },
      { step: 3, title: '성형 및 무늬 넣기', description: '반죽을 6개씩 나누어 밀대로 민 둥근 쿠키 도우로 빵 반죽의 윗부분을 씌웁니다. 스크래퍼로 바둑판 모양 칼집을 연하게 내어 설탕 접시에 굴립니다.', time: 20 },
      { step: 4, title: '2차 발효 및 굽기', description: '팬에 배치해 1.5배 부풀도록 40분 2차 발효하고, 180°C 예열 오븐에서 약 15분간 연한 미색 광이 돌 때까지만 구워냅니다.', time: 55 }
    ],
    tips: [
      '쿠키 껍질에 무늬 칼집을 낼 때 빵 반죽 속살이 노출될 정도로 세게 내면 발효하면서 빵이 터져 나오므로 가늘고 가볍게 내야 합니다.'
    ]
  },
  {
    id: 'red-bean-bread',
    name: '클래식 단팥빵',
    englishName: 'Classic Sweet Red Bean Bread',
    category: 'bread',
    difficulty: '쉬움',
    prepTime: 120,
    bakeTime: 15,
    description: '달콤하고 부드러운 팥 앙금이 촉촉한 단과자 빵 반죽 속에 듬뿍 들어간 오랜 역사와 사랑을 받아온 한국인의 소울 브레드입니다.',
    yield: 8,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '설탕', amount: 40, unit: 'g' },
      { name: '소금', amount: 4, unit: 'g' },
      { name: '드라이이스트', amount: 5, unit: 'g' },
      { name: '따뜻한 물', amount: 100, unit: 'g' },
      { name: '달걀 (상온)', amount: 1, unit: '개' },
      { name: '무염 버터 (상온)', amount: 30, unit: 'g' },
      { name: '팥 앙금', amount: 320, unit: 'g', note: '개당 40g씩 소분해 둡니다' },
      { name: '검은깨', amount: 2, unit: 'g' }
    ],
    tools: ['믹싱 볼', '밀대', '둥근 누름기 또는 계량스푼', '오븐'],
    steps: [
      { step: 1, title: '반죽 및 1차 발효', description: '강력분, 설탕, 소금, 이스트에 따뜻한 물과 달걀을 부어 반죽을 뭉칩니다. 날가루가 없어지면 버터(30g)를 넣고 글루텐이 완벽해질 때까지 15분간 치대어 1시간 1차 발효합니다.', time: 75 },
      { step: 2, title: '분할 및 휴지', description: '발효 완료된 반죽의 가스를 제거한 후 8등분(약 60g씩)하여 둥글린 다음 마르지 않게 랩을 씌워 실온에서 15분 휴지시킵니다.', time: 15 },
      { step: 3, title: '앙금 감싸기 및 성형', description: '반죽을 만두피처럼 펼쳐 중간에 팥 앙금(40g)을 넣고 끝을 잘 오므려 줍니다. 오븐 팬에 얹고 손바닥으로 살짝 납작하게 누른 뒤, 가운데 부분을 손가락이나 계량스푼 뒷면으로 깊게 꾹 눌러 우묵하게 만들고 검은깨를 뿌립니다.', time: 15 },
      { step: 4, title: '2차 발효 및 굽기', description: '따뜻한 실내에서 약 40분간 2차 발효를 합니다. 180°C 예열 오븐에서 노릇하고 먹음직스러운 짙은 갈색빛이 날 때까지 12~15분간 구워냅니다.', time: 55 }
    ],
    tips: [
      '가운데를 꾹 세게 눌러주지 않으면 오븐 안에서 구워질 때 부풀어 오르면서 팥앙금이 뭉치고 빵 모양이 공처럼 둥글게 변하므로 과감히 눌러야 합니다.'
    ]
  },
  {
    id: 'custard-cream-bread',
    name: '추억의 부드러운 슈크림빵',
    englishName: 'Custard Cream Bread',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 12,
    description: '입안 가득 흘러내리는 달콤하고 크리미한 커스터드 크림이 얇고 부드러운 단과자 빵 결 안에 숨어있는 대중적인 간식용 빵입니다.',
    yield: 8,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '설탕', amount: 35, unit: 'g' },
      { name: '소금', amount: 4, unit: 'g' },
      { name: '드라이이스트', amount: 5, unit: 'g' },
      { name: '따뜻한 우유', amount: 130, unit: 'g' },
      { name: '무염 버터', amount: 30, unit: 'g' },
      { name: '커스터드 크림 필링', amount: 240, unit: 'g', note: '미리 30g씩 8개 분량 준비' },
      { name: '달걀물 (달걀 1: 물 1)', amount: 10, unit: 'g' }
    ],
    tools: ['믹싱 볼', '밀대', '주걱', '스크래퍼', '오븐'],
    steps: [
      { step: 1, title: '빵 반죽 및 1차 발효', description: '강력분, 설탕, 소금, 이스트, 우유를 넣어 믹싱하다 버터를 더해 아기 엉덩이처럼 보드랍게 반죽을 완성하고 따뜻한 곳에서 1시간 1차 발효를 마칩니다.', time: 70 },
      { step: 2, title: '반죽 나누고 휴지', description: '기포를 가볍게 밀어 빼낸 반죽을 스크래퍼로 8등분하여 예쁘게 둥글린 다음 15분간 실온에서 마르지 않게 비닐이나 덮개를 씌워 휴지합니다.', time: 15 },
      { step: 3, title: '크림 넣기 및 조개 모양 성형', description: '휴지한 반죽을 둥근 타원형으로 밀어준 뒤, 준비한 커스터드 크림(30g)을 중앙에 얹습니다. 반을 접어 반달 모양(조개 모양)으로 만들고 가장자리를 손끝으로 꾹 꼬집어 봉한 다음 가장자리에 4군데 정도 칼집을 내 줍니다.', time: 15 },
      { step: 4, title: '2차 발효 및 굽기', description: '오븐 팬에 정성껏 줄을 맞춰 담은 후 약 40분 2차 발효합니다. 윗면에 붓으로 광택용 달걀물을 가볍게 바른 후 180°C 예열 오븐에서 10~12분간 구워냅니다.', time: 52 }
    ],
    tips: [
      '가장자리 접합부를 제대로 꼬집어 붙이지 않으면 오븐 속에서 크림의 증기압 때문에 틈이 벌어져 달콤한 슈크림이 밖으로 탈출할 수 있습니다.'
    ]
  },
  {
    id: 'chestnut-milk-bread',
    name: '달콤 밤식빵',
    englishName: 'Sweet Chestnut Milk Bread',
    category: 'bread',
    difficulty: '보통',
    prepTime: 150,
    bakeTime: 30,
    description: '고소하고 달콤한 밤 통조림 다이스가 우유 반죽 식빵 사이에 푸짐하게 들어있고 위에는 바삭한 소보로 토핑이 얹어진 식사 대용 식빵입니다.',
    yield: 1,
    ingredients: [
      { name: '강력분', amount: 280, unit: 'g' },
      { name: '설탕', amount: 30, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '인스턴트 이스트', amount: 6, unit: 'g' },
      { name: '따뜻한 우유', amount: 180, unit: 'g' },
      { name: '무염 버터', amount: 25, unit: 'g' },
      { name: '밤 통조림 다이스 (물기 뺀 것)', amount: 150, unit: 'g' },
      { name: '소보로 가루 (토핑용)', amount: 60, unit: 'g' }
    ],
    tools: ['식빵 팬 (옥수수 식빵용 1개)', '밀대', '실리콘 주걱', '오븐'],
    steps: [
      { step: 1, title: '식빵 반죽 및 1차 발효', description: '우유, 밀가루, 설탕, 소금, 이스트를 넣어 반죽하다 버터를 넣고 글루텐이 매끄럽게 늘어날 때까지 치대어 따뜻한 발효실에서 1시간 1차 발효를 합니다.', time: 70 },
      { step: 2, title: '휴지 및 밀어 펴기', description: '반죽을 꺼내 둥글려 가스를 빼고 15분간 실온 휴지합니다. 밀대로 밀어 가로 너비가 식빵 틀 크기보다 약간 작고 세로로 긴 직사각형 형태로 균일하게 밀어 줍니다.', time: 15 },
      { step: 3, title: '밤 충전 및 롤 성형', description: '민 반죽 위에 물기를 빼둔 밤 다이스(150g)를 고르게 흐트러뜨려 얹습니다. 아래에서부터 김밥을 말듯이 단단하게 돌돌 말아 끝부분을 꼼꼼히 꼬집어 붙여줍니다.', time: 15 },
      { step: 4, title: '틀 안착 및 2차 발효', description: '이음새 부분이 식빵 틀의 바닥을 향하도록 식빵 틀에 넣고, 손가락으로 꾹꾹 눌러 균형을 맞춥니다. 반죽이 틀 위 1cm 높이까지 차오르도록 따뜻한 곳에서 45분간 2차 발효를 합니다.', time: 45 },
      { step: 5, title: '토핑 및 굽기', description: '발효 완료된 식빵 윗면에 계란물(분량 외)을 얇게 바르고 준비한 소보로 가루(60g)를 골고루 가득 얹어 줍니다. 180°C 예열 오븐에 넣고 약 25~30분간 구워냅니다.', time: 30 }
    ],
    tips: [
      '구운 후 틀에서 즉시 꺼내 식힘망에 세워 식혀야 옆면이 수축하지 않고 형태가 잘 유지됩니다.'
    ]
  },
  {
    id: 'madeleine',
    name: '프렌치 레몬 마들렌',
    englishName: 'French Lemon Madeleine',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 40,
    bakeTime: 10,
    description: '귀여운 조개 모양을 한 버터 풍미 가득한 프랑스의 대표적인 티 타임 구움과자로, 향긋한 레몬 제스트가 더해져 상큼함이 터집니다.',
    yield: 12,
    ingredients: [
      { name: '달걀 (상온)', amount: 100, unit: 'g', note: '달걀 2개분' },
      { name: '설탕', amount: 90, unit: 'g' },
      { name: '레몬 제스트', amount: 2, unit: 'g', note: '레몬 껍질 노란 부분만 다진 것' },
      { name: '박력분', amount: 100, unit: 'g' },
      { name: '베이킹파우더', amount: 3, unit: 'g' },
      { name: '무염 버터 (녹인 것)', amount: 100, unit: 'g', note: '50°C 내외의 따뜻한 녹인 버터' },
      { name: '바닐라 익스트랙', amount: 2, unit: 'g' }
    ],
    tools: ['볼', '거품기', '마들렌 틀 (조개틀)', '짤주머니', '오븐'],
    steps: [
      { step: 1, title: '계란 및 레몬 설탕 혼합', description: '볼에 달걀을 풀고 설탕과 레몬 제스트를 넣어 가볍게 섞습니다. 설탕이 녹을 정도로 거품기로 서걱거리지 않게 저어 줍니다. (머랭처럼 부풀리지 않아도 됩니다)', time: 5 },
      { step: 2, title: '가루류 체 쳐 넣기', description: '박력분과 베이킹파우더를 체 쳐 넣고 거품기로 원을 그리며 뭉치지 않게 고르게 섞습니다.', time: 5 },
      { step: 3, title: '버터 혼합 및 휴지', description: '50°C 내외로 따뜻하게 녹여 둔 무염 버터를 흘려보내며 거품기로 부드럽게 섞어 매끄러운 유화를 완성합니다. 짤주머니에 반죽을 넣어 냉장고에서 최소 30분에서 1시간가량 휴지시킵니다.', time: 35 },
      { step: 4, title: '팬닝 및 배꼽 굽기', description: '마들렌 틀에 녹인 버터를 바르고 반죽을 틀의 80% 정도(개당 약 25g) 채워 짭니다. 180°C 예열 오븐에서 8~10분간 구워, 가운데가 통통하게 배꼽 모양으로 솟아오르면 오븐에서 꺼냅니다.', time: 10 }
    ],
    tips: [
      '반죽을 냉장 휴지하는 과정에서 가루가 수분을 완벽하게 머금게 되며, 구울 때 오븐의 열충격을 받아 마들렌 고유의 상징적인 배꼽이 힘 있게 위로 솟아오르게 됩니다.'
    ]
  },
  {
    id: 'canele',
    name: '보르도 바닐라 까눌레',
    englishName: 'Bordeaux Vanilla Canele',
    category: 'dessert',
    difficulty: '어려움',
    prepTime: 120,
    bakeTime: 55,
    description: '프랑스 보르도 지방의 전통 구움과자로, 겉은 갈색 캐러멜 바삭함이 가득하고 속은 촉촉하고 쫀득한 극단의 식감 대조를 선사하는 고급 구움과자입니다.',
    yield: 8,
    ingredients: [
      { name: '우유', amount: 500, unit: 'g' },
      { name: '무염 버터', amount: 50, unit: 'g' },
      { name: '설탕', amount: 200, unit: 'g' },
      { name: '박력분', amount: 120, unit: 'g' },
      { name: '달걀 (상온)', amount: 2, unit: '개' },
      { name: '달걀 노른자', amount: 2, unit: '개' },
      { name: '럼주', amount: 40, unit: 'g', note: '향을 내는 중요한 재료' },
      { name: '바닐라 빈', amount: 0.5, unit: '개', note: '또는 바닐라 페이스트 5g' }
    ],
    tools: ['편수 냄비', '볼', '체망', '까눌레 동틀 또는 실리콘틀', '오븐'],
    steps: [
      { step: 1, title: '우유 데우기', description: '냄비에 우유, 무염 버터, 바닐라 빈을 넣고 버터가 완전히 녹아 가장자리가 끓어오르는 약 80°C까지 데운 뒤 불에서 내려 50°C 정도로 식혀 둡니다.', time: 15 },
      { step: 2, title: '반죽 믹싱', description: '볼에 박력분과 설탕을 섞은 후, 풀어놓은 계란 노른자와 믹스를 넣어 섞습니다. 데운 우유 혼합액을 졸졸 부으며 거품기로 부드럽게 섞고 체망에 거른 뒤 럼주를 섞습니다.', time: 15 },
      { step: 3, title: '냉장 숙성 (24시간)', description: '완성된 반죽을 냉장실에 넣어 24시간 저온 숙성합니다. 이를 통해 기포를 빼고 겉바속촉 기둥 결이 잘 살아오르게 돕습니다.', time: 60 },
      { step: 4, title: '틀닝 및 오븐 굽기', description: '숙성된 반죽을 가볍게 섞어 준 뒤 버터를 바른 까눌레 틀에 85% 채워 담고, 220°C 고온 오븐에서 20분 구운 뒤 180°C로 내려 35분간 구워냅니다.', time: 55 }
    ],
    tips: [
      '반죽을 차가운 상태로 최소 24시간 숙성시켜야 밀가루 입자가 충분히 불어 구워질 때 꼬임이나 화산처럼 넘치는 현상이 없어집니다.'
    ]
  },
  {
    id: 'tiramisu',
    name: '이탈리안 클래식 티라미수',
    englishName: 'Italian Classic Tiramisu',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 40,
    bakeTime: 0,
    description: '오븐 없이 만드는 대표적인 이탈리아 디저트로, 에스프레소 커피에 촉촉히 적신 사보이아르디 쿠키 위에 부드럽고 리치한 마스카포네 치즈 크림을 가득 올린 입안에 사르르 녹아내리는 티라미수입니다.',
    yield: 4,
    ingredients: [
      { name: '마스카포네 치즈 (상온)', amount: 250, unit: 'g' },
      { name: '생크림 (동물성)', amount: 200, unit: 'g' },
      { name: '달걀 노른자', amount: 3, unit: '개' },
      { name: '설탕', amount: 60, unit: 'g' },
      { name: '에스프레소 커피 원액', amount: 150, unit: 'g', note: '식혀 둡니다' },
      { name: '레이디핑거 쿠키 (사보이아르디)', amount: 12, unit: '개' },
      { name: '코코아 파우더 (장식용)', amount: 10, unit: 'g' }
    ],
    tools: ['거품기', '볼', '사각 밀폐 용기', '주걱', '체망'],
    steps: [
      { step: 1, title: '계란 노른자 중탕 휘핑', description: '볼에 노른자와 설탕을 넣고 뜨거운 물 위에 올려 중탕 상태로 설탕이 완전히 녹고 뽀얗게 일어날 때까지 약 5분 거품기로 믹싱해 둡니다.', time: 10 },
      { step: 2, title: '치즈 크림 배합', description: '마스카포네 치즈를 주걱으로 부드럽게 풀고 식힌 노른자를 섞습니다. 다른 볼에 70% 뿔이 서는 농도로 휘핑한 생크림을 치즈볼에 3번 나눠 섞어 부드러운 치즈 크림을 만듭니다.', time: 15 },
      { step: 3, title: '쿠키 적시기 및 레이어링', description: '준비한 에스프레소 커피액에 레이디핑거 쿠키를 1초씩 살짝만 담갔다 빼 사각 용기 바닥에 촘촘히 깝니다. 그 위에 마스카포네 크림 절반을 평평히 바르고 이 과정을 한 번 더 반복합니다.', time: 10 },
      { step: 4, title: '냉장 숙성 및 코코아 가루 뿌리기', description: '완성된 티라미수를 냉장고에 넣어 최소 4시간 이상 굳혀 줍니다. 먹기 직전에 고운 무가당 코코아 파우더를 풍성하게 체 쳐 장식합니다.', time: 5 }
    ],
    tips: [
      '쿠키를 에스프레소에 너무 오래 적시면 죽처럼 흐물거리게 축 처지므로 빠른 손동작으로 1초 안에 앞뒤로 적셔 건져야 롤 형태가 살고 쫀득합니다.'
    ]
  },
  {
    id: 'brownie',
    name: '꾸덕한 리얼 초코 브라우니',
    englishName: 'Fudgy Real Chocolate Brownie',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 20,
    description: '밀가루를 최소한으로 사용하여 다크 초콜릿과 버터 본래의 묵직하고 꾸덕꾸덕하며 진득한 촉촉함을 최대화한 초코 마니아 강추 디저트입니다.',
    yield: 9,
    ingredients: [
      { name: '다크 커버춰 초콜릿', amount: 150, unit: 'g' },
      { name: '무염 버터', amount: 80, unit: 'g' },
      { name: '설탕', amount: 90, unit: 'g' },
      { name: '달걀 (상온)', amount: 2, unit: '개' },
      { name: '중력분 또는 박력분', amount: 50, unit: 'g' },
      { name: '코코아 파우더', amount: 20, unit: 'g' },
      { name: '소금', amount: 1, unit: 'g' },
      { name: '호두 분태 (선택)', amount: 30, unit: 'g' }
    ],
    tools: ['볼', '거품기', '실리콘 주걱', '정사각 2호 팬 (15cm)', '오븐'],
    steps: [
      { step: 1, title: '초코 버터 중탕 융합', description: '볼에 다크 초콜릿과 깍둑 썬 무염 버터를 담아 냄비 위에서 따뜻하게 중탕하며 녹여 매끄럽게 합친 뒤 미지근하게 식힙니다.', time: 10 },
      { step: 2, title: '계란 및 설탕 믹싱', description: '다른 볼에 달걀 2개, 설탕, 소금을 넣고 거품기로 설탕이 살짝 서각거림이 줄어들 때까지만 뽀얗게 풀고, 준비한 식은 초콜릿 액을 부어 섞습니다.', time: 5 },
      { step: 3, title: '가루 믹싱 및 호두 추가', description: '밀가루와 코코아 가루를 체 쳐 넣고 주걱으로 아래서 위로 끊어 섞은 뒤 호두 분태를 섞어 줍니다.', time: 5 },
      { step: 4, title: '팬닝 및 굽기', description: '시트지를 깐 15cm 사각틀에 고루 부어 평평하게 다듬고 170°C 예열 오븐에서 18~20분간 구워냅니다. 이쑤시개 꼬치로 찔렀을 때 살짝 부스러기가 묻어나오면 완성입니다.', time: 20 }
    ],
    tips: [
      '완전히 구운 후 뜨거운 상태에서 썰면 으스러지므로 상온에서 완전히 식힌 후 냉장고에 2시간 정도 두어 굳은 상태로 썰어야 예쁜 단면이 납니다.'
    ]
  },
  {
    id: 'lemon-pound-cake',
    name: '레몬 파운드 케이크',
    englishName: 'Lemon Pound Cake',
    category: 'dessert',
    difficulty: '보통',
    prepTime: 40,
    bakeTime: 35,
    description: '고소한 버터 케이크 위에 하얀 레몬 아이싱이 덮여 상큼하고 묵직한 파운드 케이크의 고전입니다.',
    yield: 1,
    ingredients: [
      { name: '무염 버터 (상온)', amount: 100, unit: 'g' },
      { name: '설탕', amount: 90, unit: 'g' },
      { name: '달걀 (상온)', amount: 2, unit: '개' },
      { name: '박력분', amount: 100, unit: 'g' },
      { name: '베이킹파우더', amount: 2, unit: 'g' },
      { name: '레몬 즙', amount: 15, unit: 'g' },
      { name: '레몬 제스트', amount: 1, unit: '개분' },
      { name: '슈가파우더 (아이싱용)', amount: 60, unit: 'g' },
      { name: '레몬 즙 (아이싱용)', amount: 12, unit: 'g' }
    ],
    tools: ['볼', '핸드믹서', '주걱', '파운드 케이크 틀', '오븐'],
    steps: [
      { step: 1, title: '버터 크림화 및 설탕 혼합', description: '상온 버터를 부드럽게 풀고 설탕과 소금, 레몬 제스트를 넣어 화이트 크림 상태가 될 때까지 믹싱합니다.', time: 8 },
      { step: 2, title: '계란 믹싱 (유화)', description: '풀어둔 계란을 조금씩 나눠 넣으며 고속 휘핑하여 분리되지 않도록 뽀얗게 융화시킵니다.', time: 10 },
      { step: 3, title: '가루 믹싱 및 베이킹', description: '밀가루와 베이킹파우더를 체 쳐 주걱으로 섞다 레몬즙(15g)을 넣고 가볍게 섞습니다. 파운드 틀에 담아 170°C에서 35분 굽습니다.', time: 42 },
      { step: 4, title: '아이싱 뿌리기', description: '슈가파우더와 레몬즙을 개어 케이크 윗면에 고루 코팅한 뒤 실온에 말려 줍니다.', time: 10 }
    ],
    tips: [
      '파운드 케이크가 다 굽히면 오븐에서 꺼내 식히고 완전히 차가워졌을 때 아이싱을 뿌려야 녹아내리지 않습니다.'
    ]
  },
  {
    id: 'baguette',
    name: '프랑스 정통 바게트',
    englishName: 'Traditional French Baguette',
    category: 'bread',
    difficulty: '어려움',
    prepTime: 240,
    bakeTime: 22,
    description: '오직 밀가루, 소금, 물, 이스트로 구워 겉은 돌처럼 단단하고 바삭하며 속은 폭신하고 담백한 프랑스 정통 식사 빵입니다.',
    yield: 2,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '차가운 물', amount: 170, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '드라이 이스트', amount: 2, unit: 'g' }
    ],
    tools: ['캔버스 천', '쿠프 나이프', '오븐', '스팀 물분무기'],
    steps: [
      { step: 1, title: '오토리즈 및 반죽', description: '밀가루와 찬물을 한 덩어리로 뭉쳐 30분 둔 뒤, 이스트와 소금을 더해 접어 늘리기 반죽 후 2시간 발효합니다.', time: 165 },
      { step: 2, title: '성형 및 바게트 밀기', description: '반죽을 2개로 나눠 15분 휴지 후, 삼단 접어 30cm 가량의 긴 바게트 모양 봉형태로 밀어 끝을 꼬집어 마감합니다.', time: 20 },
      { step: 3, title: '2차 발효 및 쿠프 칼집', description: '천 사이에 얹어 45분 2차 발효 후 오븐 팬에 담아 칼로 비스듬하게 3줄 칼집(쿠프)을 슥 냅니다.', time: 50 },
      { step: 4, title: '고온 스팀 굽기', description: '230°C 높은 온도의 오븐 안에 물스프레이를 가득 뿌려 습식 스팀을 준 후 약 22분 구워 바삭하게 완성합니다.', time: 22 }
    ],
    tips: [
      '스팀을 충분히 불어넣어 주어야 겉껍질 전분이 구워지면서 갈색 보석처럼 딱딱하고 가볍게 깨지는 매력을 냅니다.'
    ]
  },
  {
    id: 'ciabatta',
    name: '이탈리안 올리브 치아바타',
    englishName: 'Italian Olive Ciabatta',
    category: 'bread',
    difficulty: '보통',
    prepTime: 180,
    bakeTime: 20,
    description: '설탕과 버터 없이 올리브와 올리브유로 담백하고 쫄깃하게 부풀린 이탈리아 정통 샌드위치용 평평한 슬리퍼 모양 빵입니다.',
    yield: 2,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '드라이 이스트', amount: 3, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '미지근한 물', amount: 190, unit: 'g' },
      { name: '올리브 오일', amount: 15, unit: 'g' },
      { name: '블랙 올리브 슬라이스', amount: 40, unit: 'g' }
    ],
    tools: ['반죽 통', '주걱', '스크래퍼', '오븐'],
    steps: [
      { step: 1, title: '무반죽 폴딩 믹싱', description: '가루와 물, 오일, 소금을 섞어 날가루 없이 뭉친 후 흐물한 반죽을 30분 간격으로 사방 늘려 접기(폴딩)를 3번 진행합니다.', time: 100 },
      { step: 2, title: '올리브 혼합 및 발효', description: '두 번째 접기 시 올리브 슬라이스를 넣어 섞고 폴딩을 끝낸 후 1시간 30분 동안 가만히 상온 발효합니다.', time: 60 },
      { step: 3, title: '재단 및 고온 베이킹', description: '작업대 밀가루를 듬뿍 뿌리고 반죽을 직사각형으로 잘라 30분 2차 발효 후 220°C에서 스팀을 주며 20분 굽습니다.', time: 40 }
    ],
    tips: [
      '덧가루를 많이 발라야 반죽 속에 뚫린 큰 기공이 눌리지 않고 에어 룸이 고스란히 오븐까지 전달됩니다.'
    ]
  },
  {
    id: 'bagel',
    name: '뉴욕식 플레인 베이글',
    englishName: 'New York Style Plain Bagel',
    category: 'bread',
    difficulty: '보통',
    prepTime: 90,
    bakeTime: 16,
    description: '데치기 공정을 거쳐 겉은 윤기 흐르고 질깃하도록 쫄깃하며 속은 꽉 찬 촘촘함의 원조 베이글입니다.',
    yield: 4,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '설탕', amount: 15, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '드라이 이스트', amount: 4, unit: 'g' },
      { name: '미지근한 물', amount: 140, unit: 'g' },
      { name: '데치기용 물 & 꿀', amount: 1020, unit: 'g' }
    ],
    tools: ['냄비', '건지개', '밀대', '오븐'],
    steps: [
      { step: 1, title: '된 반죽 및 성형', description: '단단하고 수분 적은 반죽을 치대어 4등분한 뒤 둥글려 10분 둡니다. 밧줄 모양으로 밀어 양끝을 꼬집어 도넛 모양으로 둥글게 이어 줍니다.', time: 35 },
      { step: 2, title: '2차 발효 및 데치기', description: '30분간 가볍게 발효하고 끓는 꿀물에 베이글을 넣어 앞뒤로 각각 30초씩 짧게 데쳐내 즉시 오븐 팬에 얹습니다.', time: 40 },
      { step: 3, title: '오븐 굽기', description: '200°C 예열 오븐에 구겨지거나 주저앉기 전에 즉시 넣어 15~16분 구색이 잘 배어 노릇할 때까지 굽습니다.', time: 16 }
    ],
    tips: [
      '끓는 소다나 꿀물에 데칠 때 너무 온도가 끓어오르면 쭈글쭈글해지므로 조용히 끓는 수준에서 담가야 합니다.'
    ]
  },
  {
    id: 'pumpkin-tart',
    name: '달콤 단호박 타르트',
    englishName: 'Sweet Pumpkin Tart',
    category: 'dessert',
    difficulty: '보통',
    prepTime: 80,
    bakeTime: 30,
    description: '고소하고 아늑한 버터 향의 타르트 판에 국내산 달콤한 단호박을 가득 채워 포슬촉촉하게 구운 가을의 풍미 가득 디저트입니다.',
    yield: 1,
    ingredients: [
      { name: '박력분 (쉘)', amount: 120, unit: 'g' },
      { name: '무염 버터 (차가운것)', amount: 60, unit: 'g' },
      { name: '슈가파우더', amount: 30, unit: 'g' },
      { name: '노른자', amount: 1, unit: '개' },
      { name: '단호박 퓨레 (익힌 단호박 으깬것)', amount: 200, unit: 'g' },
      { name: '생크림', amount: 100, unit: 'g' },
      { name: '설탕 (필링)', amount: 40, unit: 'g' },
      { name: '달걀', amount: 1, unit: '개' }
    ],
    tools: ['타르트 2호 팬', '포크', '블렌더', '오븐'],
    steps: [
      { step: 1, title: '타르트쉘 반죽 및 굽기', description: '밀가루, 슈가파우더, 차가운 버터를 다져 노른자와 뭉쳐 30분 휴지 후, 밀어 타르트 틀에 안착해 포크 자국을 내고 180°C에서 15분 1차 굽습니다.', time: 65 },
      { step: 2, title: '단호박 크림 혼합 및 채우기', description: '단호박 으깬 소, 달걀, 생크림, 설탕을 믹서기에 곱게 섞은 다음 채망에 걸러 구워둔 타르트 쉘 속에 채워 줍니다.', time: 15 },
      { step: 3, title: '오븐 굽기 완성', description: '170°C 예열 오븐에 타르트를 넣고 필링이 단단해질 때까지 25~30분 굽고 식혀 줍니다.', time: 30 }
    ],
    tips: [
      '퓨레 수분을 미리 전자레인지나 프라이팬에 얹어 한번 볶아 날려 주면 더욱 진하고 쫀득한 단호박 푸딩 질감이 납니다.'
    ]
  },
  {
    id: 'palmier-carre',
    name: '초코 빨미까레',
    englishName: 'Chocolate Palmier Carre',
    category: 'cookie',
    difficulty: '어려움',
    prepTime: 120,
    bakeTime: 18,
    description: '여러 겹으로 파삭하게 구워낸 페이스트리에 진하고 향긋한 다크 초콜릿 옷을 절반 입힌 SNS 인기 파이 과자입니다.',
    yield: 6,
    ingredients: [
      { name: '중력분', amount: 150, unit: 'g' },
      { name: '차가운 버터', amount: 120, unit: 'g' },
      { name: '소금물 (차가운것)', amount: 60, unit: 'g' },
      { name: '설탕 (충전용)', amount: 40, unit: 'g' },
      { name: '코팅 다크초콜릿', amount: 150, unit: 'g' }
    ],
    tools: ['밀대', '스크래퍼', '오븐 팬', '중탕 볼'],
    steps: [
      { step: 1, title: '모래알 반죽 및 접기', description: '밀가루와 깍둑 썬 차가운 버터를 다지다 찬 소금물을 뿌려 뭉칩니다. 밀어 펴 설탕을 뿌려가며 3절 접기를 4회 반복해 수많은 결을 만들며 냉동 휴지합니다.', time: 100 },
      { step: 2, title: '블록 자르기 및 베이킹', description: '반죽을 10x12cm 직사각형으로 단정히 썰어 190°C 오븐에서 부풀 때까지 18분간 바삭하게 구워냅니다.', time: 20 },
      { step: 3, title: '초콜릿 디핑 코팅', description: '식은 파이 과자 끝부분을 잡아 중탕으로 부드럽게 녹여둔 다크 초콜릿 액에 푹 담갔다 시트 위에 식혀 굳힙니다.', time: 15 }
    ],
    tips: [
      '밀 때 밀가루 가루를 최소한으로 털어내 가며 얇게 밀어야 버터와 떡지지 않고 바삭한 한 결이 납니다.'
    ]
  },
  {
    id: 'butter-cookie',
    name: '버터링 버터쿠키',
    englishName: 'Classic Butter Cookie',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 12,
    description: '한입 깨물면 입안에 고소한 우유 버터 풍미가 퍼지며 솜사탕처럼 사르르 부서지며 녹아내리는 베이직 버터 쿠키입니다.',
    yield: 16,
    ingredients: [
      { name: '무염 버터 (상온)', amount: 100, unit: 'g' },
      { name: '슈가파우더', amount: 50, unit: 'g' },
      { name: '달걀 흰자 (상온)', amount: 30, unit: 'g' },
      { name: '박력분', amount: 120, unit: 'g' },
      { name: '바닐라 익스트랙', amount: 2, unit: 'g' }
    ],
    tools: ['별깍지', '짤주머니', '오븐 팬', '오븐'],
    steps: [
      { step: 1, title: '버터 크림화 및 슈가 혼합', description: '말랑한 버터에 슈가파우더를 체 쳐 넣고 하얗게 부풀 때까지 거품기로 약 5분 힘껏 휩해 공기를 채웁니다.', time: 10 },
      { step: 2, title: '달걀 흰자 및 가루 섞기', description: '상온의 흰자를 나눠 부어 유화시키고 박력분을 체 쳐 주걱 날로 자르듯이 80%만 신속히 개어 한 덩어리로 뭉칩니다.', time: 8 },
      { step: 3, title: '원형 깍지 짜기 및 오븐 베이킹', description: '짤주머니에 별깍지를 꽂아 둥근 버터링 링모양으로 짜준 후 170°C에서 12분간 구워 가장자리가 황금색일 때 꺼냅니다.', time: 12 }
    ],
    tips: [
      '오래 섞으면 쿠키가 딱딱한 비스킷이 되므로 주걱으로 가루가 안 보이기 시작하면 믹싱을 멈춰야 포슬포슬 녹습니다.'
    ]
  },
  {
    id: 'biscotti',
    name: '아몬드 비스코티',
    englishName: 'Almond Cantucci Biscotti',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 50,
    bakeTime: 35,
    description: '버터가 들어가지 않아 딱딱하고 고소하며 통아몬드를 가득 넣어 두 번 구워내어 아작아작 씹는 맛이 최고인 이탈리아 과자입니다.',
    yield: 12,
    ingredients: [
      { name: '박력분', amount: 150, unit: 'g' },
      { name: '설탕', amount: 70, unit: 'g' },
      { name: '달걀', amount: 2, unit: '개' },
      { name: '베이킹파우더', amount: 3, unit: 'g' },
      { name: '통아몬드', amount: 70, unit: 'g' }
    ],
    tools: ['볼', '주걱', '빵칼', '오븐'],
    steps: [
      { step: 1, title: '계란 믹싱 및 아몬드 혼합', description: '달걀과 설탕을 잘 풀고 밀가루, 베이킹파우더를 넣어 뭉친 뒤 고소하게 볶아 둔 통아몬드(70g)를 더해 가볍게 뭉칩니다.', time: 10 },
      { step: 2, title: '1차 넓게 굽기', description: '반죽을 길쭉한 바게트 빵 모양(두께 약 2cm) 타원형 덩어리로 빚어 오븐 판에 올려 170°C에서 20분 1차 굽기를 실시합니다.', time: 30 },
      { step: 3, title: '썰기 및 2차 구워 굳히기', description: '한 김 살짝 식힌 덩어리를 빵칼로 1cm 두께로 썰어 단면이 위를 향하게 눕힌 뒤 160°C에서 앞뒤로 7분씩 총 15분 더 굽습니다.', time: 10 }
    ],
    tips: [
      '1차로 굽고 너무 차갑게 식어 얼어 버린 덩어리를 칼로 썰면 아몬드가 튀어나가 다 으스러지므로, 아직 따뜻한 온기가 돌 때 비스듬히 살살 썰어내야 합니다.'
    ]
  },
  {
    id: 'croffle',
    name: '바삭 크로플',
    englishName: 'Crispy Croffle',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 6,
    description: '미니 크루아상 생지를 와플기계에 구워내어 버터 결의 쫄깃함과 바삭바삭한 격자 껍질을 함께 갖춘 최고 핫한 홈카페 단골 메뉴입니다.',
    yield: 2,
    ingredients: [
      { name: '크루아상 냉동생지', amount: 2, unit: '개' },
      { name: '설탕 (코팅용)', amount: 10, unit: 'g' },
      { name: '메이플 시럽', amount: 20, unit: 'g' }
    ],
    tools: ['와플 메이커', '집게', '식힘망'],
    steps: [
      { step: 1, title: '생지 해동', description: '냉동실의 미니 크루아상 생지를 접시에 담아 약 40분 해동하여 살짝 부풀어 말랑하게 준비합니다.', time: 40 },
      { step: 2, title: '설탕 묻히기', description: '해동 생지 표면에 설탕을 가볍게 둘러 코팅해 줍니다. 굽히면서 와플기 열에 코팅을 바삭하게 살립니다.', time: 5 },
      { step: 3, title: '와플 메이커 굽기', description: '예열한 와플 기계에 얹어 뚜껑을 잠그고 갈색빛이 솔솔 나고 향긋하게 익을 때까지 3~4분 굽고 식힘망에 식혀 시럽을 붓습니다.', time: 5 }
    ],
    tips: [
      '와플기 플레이트에 얇게 기름을 바른 뒤 구워야 크로플 결이 와플기에 붙어 터지는 사고를 면할 수 있습니다.'
    ]
  },
  {
    id: 'castella',
    name: '나가사키 카스텔라',
    englishName: 'Nagasaki Honey Castella',
    category: 'dessert',
    difficulty: '어려움',
    prepTime: 60,
    bakeTime: 40,
    description: '나무 틀에 서서히 구워내 극강의 보들보들함과 촉촉한 벌꿀 향을 보존하며 바닥에 아작한 크리스탈 자라메 설탕이 씹히는 카스텔라입니다.',
    yield: 1,
    ingredients: [
      { name: '달걀', amount: 4, unit: '개' },
      { name: '강력분', amount: 100, unit: 'g' },
      { name: '설탕', amount: 100, unit: 'g' },
      { name: '벌꿀', amount: 30, unit: 'g' },
      { name: '맛술', amount: 15, unit: 'g' },
      { name: '자라메 설탕 (우박설탕 바닥깔기용)', amount: 15, unit: 'g' }
    ],
    tools: ['카스텔라 나무틀 (또는 우유팩 틀)', '핸드믹서', '볼 2개', '유전지', '오븐'],
    steps: [
      { step: 1, title: '틀 준비 및 노른자 믹싱', description: '틀 바닥에 자라메 설탕(15g)을 깔고 유전지를 맞춥니다. 노른자에 따뜻한 물로 개어 둔 꿀물과 미림을 넣고 뽀얗게 풀어서 믹싱해 둡니다.', time: 15 },
      { step: 2, title: '단단한 흰자 머랭 치기', description: '흰자에 설탕을 나눠 넣어가며 빳빳하게 각진 윤기 흐르는 머랭을 백퍼센트 올립니다.', time: 10 },
      { step: 3, title: '반죽 배합 및 칼 정리', description: '노른자 볼에 머랭의 반과 체 친 강력분을 교대로 주걱으로 섞은 다음, 틀에 붓고 긴 꼬치나 칼끝으로 표면을 그어 기포를 죽입니다.', time: 15 },
      { step: 4, title: '베이킹 및 랩 수분 밀봉', description: '160°C 오븐에 약 40분 굽고 꺼내 즉시 뒤집어 식힌 다음, 미온 온도가 돌 때 랩으로 통째 밀봉하여 냉장고에 하루 숙성합니다.', time: 40 }
    ],
    tips: [
      '구워서 바로 먹지 않고 하루 숙성해야 전체 수분 분포가 균일해져 닭가슴살처럼 쫄깃쫀득한 일본 전통 카스텔라 질감이 완성됩니다.'
    ]
  },
  {
    id: 'palmier',
    name: '프렌치 하트 빨미에',
    englishName: 'French Sweet Palmier',
    category: 'cookie',
    difficulty: '어려움',
    prepTime: 90,
    bakeTime: 15,
    description: '나비 날개나 하트 모양 페이스트리 시트에 설탕을 듬뿍 묻혀 굽는 바삭바삭 부서지는 결 고소한 퍼프 과자 파이입니다.',
    yield: 10,
    ingredients: [
      { name: '박력분', amount: 150, unit: 'g' },
      { name: '차가운 버터', amount: 110, unit: 'g' },
      { name: '차가운 물', amount: 65, unit: 'g' },
      { name: '소금', amount: 2, unit: 'g' },
      { name: '설탕 (토핑용)', amount: 60, unit: 'g' }
    ],
    tools: ['밀대', '스크래퍼', '오븐 팬', '오븐'],
    steps: [
      { step: 1, title: '다지기 반죽 및 3단 접기', description: '밀가루 위에 차가운 버터를 난도질하듯 다져 찬 소금물을 부어 뭉친 뒤, 3절 접기를 6회 냉장 휴지를 거치며 고르게 결을 냅니다.', time: 110 },
      { step: 2, title: '하트 롤 말기', description: '얇게 늘려 펼친 반죽 면 전체에 물 스프레이 후 설탕을 가득 뿌리고 양끝 모서리에서부터 가운데로 대칭 롤을 만들어 포갭니다.', time: 20 },
      { step: 3, title: '썰고 구워내기', description: '말아진 반죽을 8mm 크기로 슬라이스 썰어 오븐 팬에 간격을 두어 올리고 190°C 예열 오븐에서 캐러멜 설탕 광택이 날 때까지 15분 굽습니다.', time: 15 }
    ],
    tips: [
      '오븐 안에서 옆으로 날개가 크게 벌어지며 퍼지므로 서로 들러붙지 않게 팬에 간격을 최소 5cm 이상 띄워 놓아야 합니다.'
    ]
  },
  {
    id: 'muffin',
    name: '블루베리 크럼블 머핀',
    englishName: 'Blueberry Crumble Muffin',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 20,
    description: '오일이나 녹인 버터로 뚝딱 섞어 만들어 속은 촉촉한 과즙 블루베리가 터지고 겉은 소보로 알갱이가 바삭하게 씹히는 컵 머핀입니다.',
    yield: 6,
    ingredients: [
      { name: '박력분', amount: 150, unit: 'g' },
      { name: '베이킹파우더', amount: 5, unit: 'g' },
      { name: '설탕', amount: 80, unit: 'g' },
      { name: '달걀', amount: 1, unit: '개' },
      { name: '카놀라유 (또는 포도씨유)', amount: 50, unit: 'g' },
      { name: '우유', amount: 70, unit: 'g' },
      { name: '블루베리 과육', amount: 80, unit: 'g' },
      { name: '크럼블 소보로', amount: 40, unit: 'g' }
    ],
    tools: ['볼 2개', '주걱', '머핀 틀', '머핀컵 유전지', '오븐'],
    steps: [
      { step: 1, title: '액체 및 가루 혼합', description: '액체(달걀, 우유, 오일) 볼을 섞고 다른 가루 볼(박력분, 설탕, 베이킹파우더)을 섞어둔 후, 가루 볼에 액체 혼합액을 부어 주걱으로 끊어가며 가볍게 섞습니다.', time: 15 },
      { step: 2, title: '블루베리 넣기 및 컵닝', description: '날가루가 대강 섞였을 때 블루베리(80g)를 섞은 후, 머핀 유전지가 깔린 틀에 70% 정도 채워 짜 올립니다.', time: 10 },
      { step: 3, title: '크럼블 토핑 및 굽기', description: '윗면에 고소하고 바삭한 크럼블 가루를 수북이 얹고 180°C 예열 오븐에서 약 20분 찔러도 묻지 않을 때까지 구워냅니다.', time: 20 }
    ],
    tips: [
      '오래 거품기로 믹싱해 치대 섞으면 질겨지므로, 날가루가 슬쩍 흩뿌려 보일 때 멈춰야 폭신폭신 머핀이 완성됩니다.'
    ]
  },
  {
    id: 'pancake',
    name: '버터밀크 팬케이크',
    englishName: 'American Buttermilk Pancakes',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 20,
    bakeTime: 8,
    description: '버터밀크를 사용해 도톰하고 탄력 있게 부풀려 구워내어 시럽과 버터를 끼얹어 아침 식사로 가볍게 먹기 좋은 팬케이크입니다.',
    yield: 4,
    ingredients: [
      { name: '중력분', amount: 120, unit: 'g' },
      { name: '설탕', amount: 20, unit: 'g' },
      { name: '베이킹파우더', amount: 4, unit: 'g' },
      { name: '소금', amount: 1, unit: 'g' },
      { name: '버터밀크 (우유 140g + 레몬즙 10g)', amount: 150, unit: 'g' },
      { name: '달걀', amount: 1, unit: '개' },
      { name: '녹인 무염 버터', amount: 20, unit: 'g' }
    ],
    tools: ['거품기', '프라이팬', '뒤집개', '국자'],
    steps: [
      { step: 1, title: '도우 배합', description: '우유에 레몬즙을 타서 홈베이킹 버터밀크를 개고 달걀과 녹인 버터를 합칩니다. 밀가루 등의 가루 혼합 재료를 타서 대강 섞어 가볍게 반죽을 만듭니다.', time: 12 },
      { step: 2, title: '팬 코팅 및 예열', description: '예열된 프라이팬 코팅면에 소량의 기름을 바르고 거의 자국이 없게 타월로 닦아내 약불에 유지합니다.', time: 5 },
      { step: 3, title: '굽기 및 기포 뒤집기', description: '국자로 반죽을 덜어 원형을 잡아 얹고 약불에서 굽다 표면에 공기 기포 구멍이 보글보글 뚫리기 시작할 때 뒤집개로 부드럽게 반전시켜 1분 더 굽습니다.', time: 8 }
    ],
    tips: [
      '기름 웅덩이가 고여 있지 않고 닦아낸 판에 올려야 얼룩 없이 고운 황금 비단 색 단면이 나옵니다.'
    ]
  },
  {
    id: 'waffle',
    name: '벨기에 리에주 와플',
    englishName: 'Belgian Liege Waffle',
    category: 'dessert',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 6,
    description: '이스트 발효 빵 결속에 펄 슈가가 박혀 와플기에 누를 때 녹아내리며 아작거리는 겉바속촉 수제 벨기에 리에주식 와플입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분', amount: 200, unit: 'g' },
      { name: '설탕', amount: 20, unit: 'g' },
      { name: '소금', amount: 3, unit: 'g' },
      { name: '드라이 이스트', amount: 4, unit: 'g' },
      { name: '따뜻한 우유', amount: 90, unit: 'g' },
      { name: '달걀 (상온)', amount: 1, unit: '개' },
      { name: '무염 버터', amount: 60, unit: 'g' },
      { name: '펄 슈가 (우박설탕)', amount: 45, unit: 'g' }
    ],
    tools: ['와플 메이커', '집게', '식힘망'],
    steps: [
      { step: 1, title: '와플 도우 및 1차 발효', description: '밀가루, 설탕, 소금, 이스트, 우유, 달걀을 치대다 버터를 더해 10분간 세게 반죽을 잡아 한 덩어리로 1시간 동안 발효합니다.', time: 70 },
      { step: 2, title: '우박설탕 결합 및 분할', description: '발효 완료 반죽에 펄 슈가를 흩뿌리고 반죽 틈새에 고루 으깨 섞어 6개 둥글림 후 15분간 실온 휴지합니다.', time: 20 },
      { step: 3, title: '와플기에 눌러 굽기', description: '예열된 와플 판에 반죽을 얹고 밀폐시켜 3~4분 구워냅니다. 펄 슈가가 캐러멜화되어 윤기가 흐르면 꺼내어 식힙니다.', time: 6 }
    ],
    tips: [
      '일반 백설탕은 얇은 플레이트에 달라붙어 타기 때문에 알이 굵고 천천히 녹는 펄 슈가를 사용해야 겉 코팅이 깔끔해집니다.'
    ]
  },
  {
    id: 'choux',
    name: '바닐라 베이비 슈크림',
    englishName: 'French Vanilla Cream Choux',
    category: 'dessert',
    difficulty: '어려움',
    prepTime: 60,
    bakeTime: 25,
    description: '익힌 호화 반죽으로 구워 내어 속에 빈 공간이 가득 찬 슈 껍질에 차갑고 부드러운 천연 바닐라 커스터드 생크림을 한가득 충전한 프랑스 구움과자입니다.',
    yield: 10,
    ingredients: [
      { name: '물', amount: 60, unit: 'g' },
      { name: '우유', amount: 60, unit: 'g' },
      { name: '무염 버터', amount: 50, unit: 'g' },
      { name: '박력분', amount: 75, unit: 'g' },
      { name: '소금 & 설탕', amount: 4, unit: 'g' },
      { name: '달걀', amount: 3, unit: '개' },
      { name: '커스터드 디플로매트 크림', amount: 300, unit: 'g' }
    ],
    tools: ['냄비', '거품기', '짤주머니', '원형 깍지', '오븐'],
    steps: [
      { step: 1, title: '반죽 호화 (볶기)', description: '냄비에 물, 우유, 버터, 설탕, 소금을 끓이다 끓으면 밀가루를 털어 섞습니다. 약불에서 반죽 바닥에 하얀 막이 살짝 생길 때까지 1~2분 주걱으로 세게 볶아 호화합니다.', time: 15 },
      { step: 2, title: '계란 섞어 농도 잡기', description: '한 김 식힌 미지근한 반죽 볼에 달걀을 여러 번 나누어 붓고 섞어, 주걱을 들어 올렸을 때 반죽이 V자로 늘어질 때까지 농도를 조정합니다.', time: 10 },
      { step: 3, title: '팬닝 및 굽기', description: '둥근 깍지 짤주머니로 짜준 후 물을 가득 스프레이해주고 190°C 오븐에서 15분 구워 부풀리고 170°C에서 10분 더 건조 굽기합니다.', time: 25 },
      { step: 4, title: '크림 주입 완성', description: '식은 슈 바닥에 구멍을 뚫고, 생크림과 혼합한 바닐라 커스터드 크림을 짤주머니로 가득 짜 넣습니다.', time: 10 }
    ],
    tips: [
      '굽는 도중 오븐 뚜껑을 여는 행위는 찬 공기가 들어가 부풀어 오른 팽창 슈 구조를 주저앉게 만드는 최대 원인이므로 절대 금물입니다.'
    ]
  },
  {
    id: 'garlic-naan',
    name: '인도식 갈릭 난',
    englishName: 'Indian Garlic Naan',
    category: 'bread',
    difficulty: '쉬움',
    prepTime: 60,
    bakeTime: 6,
    description: '요거트를 넣은 촉촉하고 신축성 좋은 반죽을 얇고 넓게 밀어 마른 프라이팬에서 높은 온도로 구워 마늘 버터를 발라 풍미를 더한 담백한 인도 식사 빵입니다.',
    yield: 4,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '플레인 요거트', amount: 50, unit: 'g' },
      { name: '따뜻한 물', amount: 110, unit: 'g' },
      { name: '드라이 이스트', amount: 3, unit: 'g' },
      { name: '설탕 & 소금', amount: 14, unit: 'g' },
      { name: '다진 마늘 (토핑용)', amount: 20, unit: 'g' },
      { name: '무염 버터 (바르는 녹인것)', amount: 30, unit: 'g' }
    ],
    tools: ['프라이팬', '밀대', '솔'],
    steps: [
      { step: 1, title: '요거트 반죽 및 1차 발효', description: '밀가루, 이스트, 설탕, 소금, 물, 요거트를 뭉쳐 둥글려 볼에 얹고 45분 실온 발효합니다.', time: 50 },
      { step: 2, title: '분할 및 모양 늘리기', description: '반죽을 4개로 쪼개어 밀대로 원형이나 길쭉한 눈물 모양 2mm 두께로 밀어 위에 다진 마늘을 콕콕 누르듯이 박아 둡니다.', time: 15 },
      { step: 3, title: '마른 팬 고온 굽기', description: '아주 뜨거운 마른 팬에 마늘이 없는 면을 올려 표면이 부풀도록 굽고 뒤집어 마늘 쪽을 구운 뒤 건져 녹인 갈릭 버터를 바릅니다.', time: 6 }
    ],
    tips: [
      '오일을 두르지 않은 아주 뜨겁게 달군 석쇠나 팬에 구워야 특유의 그을음과 부푼 기포가 납니다.'
    ]
  },
  {
    id: 'english-muffin',
    name: '영국식 잉글리시 머핀',
    englishName: 'English Muffins with Cornmeal',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 14,
    description: '옥수수 가루의 거칠고 고소한 표면 토핑과 납작하고 둥근 원반형 구조를 지녀 가볍게 구워 버터를 끼얹는 영국의 식사 대용 아침 빵입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분', amount: 250, unit: 'g' },
      { name: '이스트', amount: 4, unit: 'g' },
      { name: '설탕', amount: 15, unit: 'g' },
      { name: '소금', amount: 5, unit: 'g' },
      { name: '미지근한 물', amount: 160, unit: 'g' },
      { name: '버터', amount: 15, unit: 'g' },
      { name: '콘밀 (옥수수 가루)', amount: 30, unit: 'g' }
    ],
    tools: ['쿠키 원형 커터', '밀대', '평평한 무거운 틀', '오븐'],
    steps: [
      { step: 1, title: '반죽 1차 발효', description: '밀가루, 이스트, 소금, 설탕, 물, 버터를 치대 매끈하게 반죽하고 볼을 감싸 1시간 따뜻하게 발효합니다.', time: 70 },
      { step: 2, title: '원형 재단 및 콘밀 입히기', description: '1.5cm 두께로 반죽을 밀고 9cm 지름 둥근 링 틀로 커팅해 앞뒷면에 옥수수 가루를 풍성히 묻혀 30분 2차 발효합니다.', time: 45 },
      { step: 3, title: '원반 납작 굽기', description: '반죽 윗면에 유전지를 깔고 무거운 다른 오븐 팬을 얹어 눌러 납작하게 모양을 잡고 180°C에서 14분 구워 완성합니다.', time: 14 }
    ],
    tips: [
      '포크로 잉글리시 머핀 테두리를 뺑 둘러 구멍을 낸 후 손으로 갈라야 속의 쫄깃한 기공 면이 짓눌리지 않아 토스터에 구울 때 바삭함이 극대화됩니다.'
    ]
  },
  {
    id: 'pita-bread',
    name: '그리스식 공기주머니 피타 브레드',
    englishName: 'Greek Pita Pocket Bread',
    category: 'bread',
    difficulty: '쉬움',
    prepTime: 90,
    bakeTime: 6,
    description: '고온 오븐 속에서 수분이 증기압으로 한 번에 부풀며 속에 둥근 동굴 공기 주머니 포켓이 생기는 그리스 전통 납작 빵입니다.',
    yield: 4,
    ingredients: [
      { name: '강력분', amount: 200, unit: 'g' },
      { name: '이스트', amount: 3, unit: 'g' },
      { name: '설탕 & 소금', amount: 14, unit: 'g' },
      { name: '미지근한 물', amount: 130, unit: 'g' },
      { name: '올리브유', amount: 10, unit: 'g' }
    ],
    tools: ['밀대', '오븐 또는 프라이팬'],
    steps: [
      { step: 1, title: '반죽 및 발효', description: '가루와 물, 기름을 섞어 둥글림 반죽 후 45분 실온 발효합니다. 4개로 분할 둥글려 10분 휴지시킵니다.', time: 68 },
      { step: 2, title: '둥근 밀기 및 고온 베이킹', description: '반죽을 밀대로 지름 15cm 두께 3mm로 균일하게 둥글게 밀어냅니다. 240°C 초고온 예열 오븐이나 프라이팬에 올리면 풍선처럼 부풀며 속이 벌어지는데 이때 5~6분 내로 빠르게 구워 꺼냅니다.', time: 22 }
    ],
    tips: [
      '밀 때 밀대 끝으로 구멍이나 상처를 내면 그 틈새로 내부 압력 수증기가 빠져나가 빵이 부풀지 않고 공기 주머니 포켓이 나지 않으므로 평평하고 고르게 늘려야 합니다.'
    ]
  },
  {
    id: 'crepe',
    name: '프렌치 밀크 크레페',
    englishName: 'French Sweet Crepes',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 10,
    description: '종잇장처럼 아주 얇게 구워내어 딸기나 바나나 누텔라 등을 얹어 돌돌 말아 가볍게 티타임에 곁들이는 프랑스 파리 길거리 식사 겸 디저트입니다.',
    yield: 6,
    ingredients: [
      { name: '박력분', amount: 100, unit: 'g' },
      { name: '설탕 & 소금', amount: 21, unit: 'g' },
      { name: '달걀', amount: 2, unit: '개' },
      { name: '우유 (상온)', amount: 250, unit: 'g' },
      { name: '녹인 무염 버터', amount: 25, unit: 'g' }
    ],
    tools: ['거품기', '체망', '둥근 코팅 프라이팬', '국자', '뒤집개 또는 젓가락'],
    steps: [
      { step: 1, title: '반죽 믹싱 및 고운 체 거르기', description: '밀가루와 설탕에 달걀을 풀고 우유를 나눠 부어가며 물처럼 묽게 갠 뒤 녹인 버터를 섞습니다. 덩어리 없이 고운 체에 2번 걸러 냉장실에 20분 보관합니다.', time: 30 },
      { step: 2, title: '얇게 퍼뜨려 굽기', description: '약불 코팅 팬에 기름을 키친타월로 살짝 닦아냅니다. 반죽 한 국자를 부어 즉시 팬 손잡이를 잡고 흔들어 넓게 원형으로 종이처럼 얇게 펼쳐 줍니다.', time: 5 },
      { step: 3, title: '뒤집고 식히기', description: '가장자리가 바삭하게 마르고 갈색 반점이 보일 즈음 긴 젓가락으로 슬쩍 들어 뒤집어 20초간 짧게 굽고 건집니다.', time: 5 }
    ],
    tips: [
      '반죽을 냉장실에 휴지해 글루텐을 가라앉혀야 얇게 펴도 찢어지지 않고 찰랑거리는 크레페 지붕 쉘이 완성됩니다.'
    ]
  },
  {
    id: 'donut',
    name: '옛날 시장 꽈배기 도넛',
    englishName: 'Korean Twisted Fried Donuts',
    category: 'dessert',
    difficulty: '보통',
    prepTime: 90,
    bakeTime: 10,
    description: '찹쌀가루를 넣어 겉은 바삭하고 속은 쫄깃하며 달콤한 시나몬 설탕옷을 입혀 먹는 한국 전통 시장식 꽈배기 도넛입니다.',
    yield: 8,
    ingredients: [
      { name: '강력분', amount: 200, unit: 'g' },
      { name: '찹쌀가루', amount: 50, unit: 'g' },
      { name: '설탕 & 소금', amount: 29, unit: 'g' },
      { name: '드라이 이스트', amount: 5, unit: 'g' },
      { name: '따뜻한 우유', amount: 150, unit: 'g' },
      { name: '버터', amount: 25, unit: 'g' },
      { name: '튀김용 식용유', amount: 800, unit: 'g' },
      { name: '코팅용 설탕', amount: 50, unit: 'g' }
    ],
    tools: ['튀김 전용 깊은 냄비', '튀김 온도계', '집게', '식힘망'],
    steps: [
      { step: 1, title: '단 반죽 및 1차 발효', description: '밀가루, 찹쌀가루, 설탕, 소금, 이스트, 우유를 넣어 뭉친 뒤 버터를 더해 10분 반죽하고 45분 발효합니다.', time: 55 },
      { step: 2, title: '꽈배기 모양 비틀어 꼬기', description: '반죽을 8등분 둥글려 10분 휴지 후, 손바닥으로 밀어 30cm 긴 줄로 늘려 양손을 위아래 엇갈려 밀어 꼰 뒤 끝을 포개 봉하여 꼬임을 만듭니다.', time: 20 },
      { step: 3, title: '2차 발효 및 튀기기', description: '실온 20분 발효 뒤 170°C 끓는 기름 솥에 넣어 골고루 둥글리며 황금 갈색이 나도록 각각 2~3분간 골고루 튀겨 냅니다.', time: 25 },
      { step: 4, title: '설탕 옷 입히기', description: '꺼낸 뜨거운 도넛을 즉시 설탕 봉지에 넣어 흔들어 달콤하게 설탕 막을 입힙니다.', time: 3 }
    ],
    tips: [
      '170°C 일정한 기름 온도를 맞추지 않으면 속살은 질척하게 덜 익거나 겉만 탈 수 있어 온도계 확인이 필수적입니다.'
    ]
  },
  {
    id: 'french-toast',
    name: '호텔식 촉촉 프렌치 토스트',
    englishName: 'Classic Hotel Style French Toast',
    category: 'dessert',
    difficulty: '쉬움',
    prepTime: 20,
    bakeTime: 10,
    description: '계란, 우유, 생크림 믹스에 두툼하게 썬 식빵을 가득 적신 후 버터에 약불로 은근하게 구워내어 부드러운 푸딩처럼 살살 녹는 호텔 조식 스타일 토스트입니다.',
    yield: 2,
    ingredients: [
      { name: '두꺼운 식빵', amount: 2, unit: '장' },
      { name: '달걀', amount: 2, unit: '개' },
      { name: '우유', amount: 100, unit: 'g' },
      { name: '설탕 & 소금', amount: 16, unit: 'g' },
      { name: '무염 버터 (팬용)', amount: 20, unit: 'g' },
      { name: '메이플 시럽', amount: 20, unit: 'g' }
    ],
    tools: ['대접', '거품기', '프라이팬', '뒤집개'],
    steps: [
      { step: 1, title: '계란액 믹싱', description: '넓은 그릇에 계란, 우유, 설탕, 소금을 털어 넣고 거품기로 설탕 입자가 고루 풀릴 때까지 섞어 줍니다.', time: 5 },
      { step: 2, title: '빵 흠뻑 적시기', description: '두툼한 식빵을 넣어 빵 내부의 마른 단면이 계란 혼합물을 충분히 마셔 머금을 때까지 앞뒤로 뒤집어 가며 10분간 둡니다.', time: 10 },
      { step: 3, title: '약불 버터 팬 프라이', description: '예열한 팬에 버터를 녹이고 빵을 올려 약불에서 겉이 캐러멜 갈색빛이 날 때까지 속살까지 천천히 뒤집어 가며 각각 4~5분간 굽습니다.', time: 10 },
      { step: 4, title: '시럽 마감', description: '접시에 올려 메이플 시럽을 붓고 기호에 맞게 슈가파우더를 뿌려 완성합니다.', time: 2 }
    ],
    tips: [
      '반드시 불은 최고 약하게 유지해야 계란물이 타서 쓴맛이 나지 않고 속까지 수분이 가두어 푸딩처럼 부풀어 촉촉합니다.'
    ]
  },
  {
    id: 'mocha-bun',
    name: '로티보이 모카번',
    englishName: 'Roti Boy Coffee Mocha Bun',
    category: 'bread',
    difficulty: '보통',
    prepTime: 120,
    bakeTime: 15,
    description: '진한 커피 맛 쿠키 쉘 모자가 폭신한 번 윗면에 녹아 코팅되어 구워지고 속에는 짭조름한 버터 동굴이 뚫려 매혹적인 단짠 번입니다.',
    yield: 6,
    ingredients: [
      { name: '강력분 (빵반죽)', amount: 200, unit: 'g' },
      { name: '설탕 & 소금 (빵반죽용)', amount: 33, unit: 'g' },
      { name: '드라이 이스트', amount: 4, unit: 'g' },
      { name: '따뜻한 우유', amount: 110, unit: 'g' },
      { name: '가선 버터 (속버터용)', amount: 30, unit: 'g' },
      { name: '버터 (반죽용)', amount: 20, unit: 'g' },
      { name: '버터 & 설탕 (모카용)', amount: 80, unit: 'g' },
      { name: '달걀 & 박력분 (모카용)', amount: 100, unit: 'g' },
      { name: '커피 에센스액', amount: 10, unit: 'g' }
    ],
    tools: ['짤주머니', '볼 2개', '오븐'],
    steps: [
      { step: 1, title: '빵 반죽 및 모카 커피 크림 만들기', description: '빵 재료를 치대어 버터와 반죽하고 1시간 발효시킵니다. 토핑용 버터, 설탕, 계란, 커피액, 박력분을 섞어 짤주머니에 담아 둡니다.', time: 85 },
      { step: 2, title: '가선 버터 충전 성형', description: '반죽을 6개로 쪼개어 가스를 빼고 10분 둥글려, 납작하게 펴 냉동실의 가선 버터 조각(5g)을 올려 터지지 않게 꼭 꼬집어 오므립니다.', time: 15 },
      { step: 3, title: '2차 발효 및 토핑 크림 올리기', description: '40분 2차 발효를 마치고, 빵 윗부분 중심에서부터 모카크림을 나선형 모양으로 2/3 지점까지만 짜 올립니다.', time: 50 },
      { step: 4, title: '오븐 베이킹', description: '180°C 예열 오븐에서 15분간 구우면 모카크림이 아래로 사르르 흘러내려 도넛 모자를 씌우듯 바삭하게 구워집니다.', time: 15 }
    ],
    tips: [
      '크림 토핑을 밑바닥까지 가득 짜면 오븐 팬 바닥에 쏟아져 타기 때문에 2/3 수준으로 윗면만 얹어 굽는 것이 노하우입니다.'
    ]
  },
  {
    id: 'milk-bread',
    name: '폭신 촉촉 우유식빵',
    englishName: 'Soft Fluffy Milk Bread',
    category: 'bread',
    difficulty: '보통',
    prepTime: 150,
    bakeTime: 30,
    description: '물 없이 100% 우유로만 구워내어 부드러움과 우유의 고소한 풍미가 닭가슴살 뜯어지듯 결결이 살아 찢어지는 클래식 식빵입니다.',
    yield: 1,
    ingredients: [
      { name: '강력분', amount: 300, unit: 'g' },
      { name: '이스트', amount: 6, unit: 'g' },
      { name: '설탕 & 소금', amount: 30, unit: 'g' },
      { name: '따뜻한 우유', amount: 205, unit: 'g' },
      { name: '버터', amount: 25, unit: 'g' }
    ],
    tools: ['식빵 전용 틀', '밀대', '오븐'],
    steps: [
      { step: 1, title: '글루텐 반죽 및 1차 발효', description: '밀가루, 우유, 이스트, 설탕, 소금을 섞어 버터를 넣고 반죽이 얇은 막으로 비쳐 찢어지지 않을 때까지 15분 치대어 1시간 동안 1차 발효합니다.', time: 75 },
      { step: 2, title: '3분할 성형', description: '가스를 빼내 3등분 둥글려 15분 휴지 후, 각각 길게 밀대로 밀어 양옆을 3단으로 포개 접은 다음 원통형으로 돌돌 말아 이음새를 봉합니다.', time: 30 },
      { step: 3, title: '틀닝 및 2차 발효 굽기', description: '틀에 나란히 담아 틀 위 1cm까지 반죽이 차도록 40분간 2차 발효 후, 180°C 예열 오븐 하단에 넣어 노릇하게 30분간 구워냅니다.', time: 70 }
    ],
    tips: [
      '굽자마자 식빵 틀을 바닥에 쾅 쳐서 충격을 준 뒤 즉시 빼내 식힘망에 세워 식혀야 식빵 허리가 꺾이지 않습니다.'
    ]
  },
  {
    id: 'sourdough',
    name: '천연발효종 시골 사워도우',
    englishName: 'Rustic Sourdough Country Bread',
    category: 'bread',
    difficulty: '어려움',
    prepTime: 360,
    bakeTime: 35,
    description: '밀가루로 기른 유산균 천연 발효 스타터로 구워 시큼한 산미 풍미와 누룽지처럼 단단바삭한 껍질, 속의 커다란 기공이 특징인 유럽 건강 빵입니다.',
    yield: 1,
    ingredients: [
      { name: '강력분 (호밀가루 약간 포함)', amount: 350, unit: 'g' },
      { name: '천연발효 스타터', amount: 70, unit: 'g' },
      { name: '생수 (염소 없는물)', amount: 230, unit: 'g' },
      { name: '소금', amount: 7, unit: 'g' }
    ],
    tools: ['반네톤 바구니', '쿠프 칼', '더치 오븐 주물냄비', '오븐'],
    steps: [
      { step: 1, title: '오토리즈 및 늘려 접기', description: '스타터를 물에 풀고 밀가루를 섞어 45분 방치 후 소금을 더합니다. 45분 간격으로 반죽을 위로 들어 올려 접는 늘려접기(폴딩)를 총 4회(3시간) 진행하며 1차 발효합니다.', time: 235 },
      { step: 2, title: '저온 숙성', description: '둥글려 원형을 잡고 덧가루(쌀가루)를 뿌린 바구니에 담아 냉장고에 12시간 동안 넣어 저온 발효합니다.', time: 30 },
      { step: 3, title: '칼집 및 주물냄비 스팀 굽기', description: '반죽을 종이 위에 쏟아 면도칼로 사선 쿠프 칼집을 1줄 슥 긋습니다. 달궈 둔 주물냄비에 넣고 뚜껑 닫아 250°C에서 20분 굽고, 뚜껑을 열어 오븐을 220°C로 낮추어 표면이 딱딱하게 갈색 무늬가 나도록 15분 더 구워냅니다.', time: 35 }
    ],
    tips: [
      '주물 냄비 뚜껑을 덮어 가둔 자체 스팀 열이 빵의 기공을 크게 팽창시키고 껍질의 바삭함을 완성해 줍니다.'
    ]
  },
  {
    id: 'souffle-pancake',
    name: '폭신 촉촉 수플레 팬케이크',
    englishName: 'Japanese Souffle Pancakes',
    category: 'dessert',
    difficulty: '어려움',
    prepTime: 30,
    bakeTime: 10,
    description: '달걀 흰자 머랭 거품을 최대화해 둥글게 팬에 올려 물을 부어 스팀식으로 쪄내듯 구워내어 푸딩처럼 사르르 녹아 없어지는 수플레입니다.',
    yield: 2,
    ingredients: [
      { name: '달걀 (차가운것)', amount: 2, unit: '개' },
      { name: '우유', amount: 20, unit: 'g' },
      { name: '박력분', amount: 35, unit: 'g' },
      { name: '설탕', amount: 25, unit: 'g' },
      { name: '바닐라 익스트랙', amount: 2, unit: 'g' }
    ],
    tools: ['핸드믹서', '볼 2개', '실리콘 주걱', '코팅 프라이팬 및 뚜껑', '뒤집개'],
    steps: [
      { step: 1, title: '노른자 페이스트 및 단단 머랭', description: '노른자에 우유, 바닐라, 밀가루를 섞어 고운 풀을 만듭니다. 다른 볼에 흰자 2개와 설탕을 털어 넣어가며 아주 윤기 흐르고 단단하게 솟는 머랭을 칩니다.', time: 13 },
      { step: 2, title: '반죽 배합', description: '노른자 볼에 머랭의 1/3을 섞고 나머지 머랭을 다 넣어 주걱으로 기포가 꺼지지 않게 아주 살살 끊어 올리며 빠르게 섞습니다.', time: 5 },
      { step: 3, title: '스팀식 약불 프라잉', description: '약불 예열한 팬에 반죽을 아이스크림 볼처럼 둥글고 높게 얹습니다. 팬 빈 곳에 물 1큰술을 부어 즉시 뚜껑을 닫고 5분간 스팀 굽고, 뒤집어 다시 물을 뿌려 뚜껑 닫고 4분 더 쪄 냅니다.', time: 10 }
    ],
    tips: [
      '머랭 기포가 꺼지거나 설탕량이 부족하면 팬 위에 얹자마자 호떡처럼 넓적하게 흘러 퍼져 버리므로 빳빳한 머랭 치기가 생명입니다.'
    ]
  },
  {
    id: 'swiss-roll',
    name: '도지마 롤케이크',
    englishName: 'Japanese Cream Swiss Roll',
    category: 'dessert',
    difficulty: '보통',
    prepTime: 50,
    bakeTime: 12,
    description: '푹신보들한 시트 사이에 달지 않은 고소한 우유 생크림을 한가득 뚱뚱하게 말아 가득 채워 굳힌 롤케이크입니다.',
    yield: 1,
    ingredients: [
      { name: '달걀', amount: 4, unit: '개' },
      { name: '설탕 (분할용)', amount: 80, unit: 'g' },
      { name: '박력분', amount: 70, unit: 'g' },
      { name: '우유', amount: 30, unit: 'g' },
      { name: '식용유', amount: 20, unit: 'g' },
      { name: '동물성 생크림 (필링)', amount: 250, unit: 'g' }
    ],
    tools: ['정사각 롤케이크 팬', '핸드믹서', '볼 2개', '유전지', '긴 스패출러'],
    steps: [
      { step: 1, title: '시트 반죽 및 베이킹', description: '노른자에 오일, 우유, 밀가루를 섞고 흰자에 설탕을 쳐서 부드러운 머랭을 쳐 섞습니다. 유전지를 깐 사각 팬에 부어 180°C 예열 오븐에서 12분 굽고 식힙니다.', time: 30 },
      { step: 2, title: '단단한 생크림 휘핑', description: '동물성 생크림(250g)에 설탕(25g)을 넣고 고속으로 개어 롤이 잘 말려 고정되도록 아주 매트하고 뻑뻑한 100% 생크림 휘핑을 칩니다.', time: 8 },
      { step: 3, title: '크림 돔 쌓아 말기', description: '시트 위에 크림을 얹고 말기 시작 지점만 둥글게 산처럼 돔형으로 높게 쌓습니다. 유전지를 들어 앞으로 포개듯 말아 꽁꽁 싸서 냉장고에 2시간 굳혀 냅니다.', time: 12 }
    ],
    tips: [
      '생크림이 단단하지 않고 조금이라도 흐르면 말 때 옆구리로 다 새어나가 단면 고정이 안 되므로 뻑뻑하게 휘핑해야 합니다.'
    ]
  },
  {
    id: 'gingerbread',
    name: '진저브레드맨 쿠키',
    englishName: 'Gingerbread Man Cookie',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 60,
    bakeTime: 10,
    description: '생강가루와 시나몬의 알싸하고 향긋한 향이 풍부한 겨울 마스코트 모양의 아기자기한 아이싱 장식 쿠키입니다.',
    yield: 12,
    ingredients: [
      { name: '무염 버터', amount: 70, unit: 'g' },
      { name: '흑설탕', amount: 60, unit: 'g' },
      { name: '꿀 (또는 올리고당)', amount: 40, unit: 'g' },
      { name: '달걀', amount: 25, unit: 'g' },
      { name: '박력분', amount: 180, unit: 'g' },
      { name: '생강가루 & 계피가루', amount: 5, unit: 'g' },
      { name: '데코용 슈가파우더 & 물', amount: 30, unit: 'g' }
    ],
    tools: ['진저맨 쿠키커터', '밀대', '실리콘 주걱', '오븐'],
    steps: [
      { step: 1, title: '버터 크림화 및 반죽 휴지', description: '버터에 흑설탕, 꿀, 계란을 휩해 풀고 체 친 가루와 생강, 시나몬 가루를 섞어 한 덩어리로 뭉친 뒤 30분 냉장 휴지합니다.', time: 45 },
      { step: 2, title: '모양 찍기 및 굽기', description: '3mm 두께로 밀어 진저맨 커터로 찍어 얹어 180°C 예열 오븐에서 10분간 구운 뒤 완전히 단단하게 식혀 둡니다.', time: 15 },
      { step: 3, title: '아이싱 데코 장식', description: '슈가파우더와 미세량의 물을 섞어 되직한 흰색 아이싱을 짤주머니로 정교하게 얼굴과 단추를 짜 장식합니다.', time: 10 }
    ],
    tips: [
      '생강가루가 버터의 묵직한 기름 맛을 잡아 고소하고 알싸하여 크리스마스 티타임에 제격입니다.'
    ]
  },
  {
    id: 'double-chocolate-cookie',
    name: '더블 초코칩 쿠키',
    englishName: 'Double Chocolate Cookie',
    category: 'cookie',
    difficulty: '쉬움',
    prepTime: 30,
    bakeTime: 10,
    description: '코코아 가루가 든 달콤한 다크 도우 속에 화이트와 다크 초코칩이 더블로 콕콕 박힌 극강의 초코 쿠키입니다.',
    yield: 10,
    ingredients: [
      { name: '무염 버터 (상온)', amount: 80, unit: 'g' },
      { name: '설탕', amount: 80, unit: 'g' },
      { name: '달걀', amount: 1, unit: '개' },
      { name: '박력분', amount: 110, unit: 'g' },
      { name: '코코아 가루', amount: 20, unit: 'g' },
      { name: '화이트 & 다크 초코칩', amount: 100, unit: 'g' }
    ],
    tools: ['볼', '거품기', '스쿱', '오븐 팬', '오븐'],
    steps: [
      { step: 1, title: '버터 믹싱 및 가루 혼합', description: '버터와 설탕, 계란을 섞어 크림화한 뒤 체 친 박력분과 코코아 가루를 주걱으로 가볍게 섞어 반죽을 뭉칩니다.', time: 13 },
      { step: 2, title: '초코칩 혼합 및 팬닝', description: '준비한 화이트와 다크 초코칩을 반죽에 고루 섞어 냉장고에 15분 두고 스쿱으로 떼어 180°C에서 10분 굽습니다.', time: 27 }
    ],
    tips: [
      '화이트 초코칩이 시각적인 화려함을 더하고 쌉쌀한 다크 가루와 환상적인 단맛 융합을 자랑합니다.'
    ]
  },
  {
    id: 'garlic-baguette',
    name: '갈릭 마늘 바게트빵',
    englishName: 'Korean Sweet Garlic Bread',
    category: 'bread',
    difficulty: '쉬움',
    prepTime: 20,
    bakeTime: 12,
    description: '시판용 바게트 틈새에 마늘, 연유, 버터 마요 소스를 듬뿍 채워 구워낸 겉은 바삭하고 속은 촉촉한 한국식 갈릭 번입니다.',
    yield: 1,
    ingredients: [
      { name: '바게트 빵', amount: 1, unit: '개' },
      { name: '녹인 버터', amount: 50, unit: 'g' },
      { name: '다진 마늘', amount: 30, unit: 'g' },
      { name: '연유', amount: 30, unit: 'g' },
      { name: '마요네즈', amount: 15, unit: 'g' },
      { name: '파슬리 가루', amount: 3, unit: 'g' }
    ],
    tools: ['빵칼', '실리콘 붓', '오븐 팬', '오븐'],
    steps: [
      { step: 1, title: '바게트 틈 슬라이스 및 소스 혼합', description: '바게트 빵 바닥은 남긴 채 사선으로 칼집 슬라이스를 냅니다. 소스볼에 녹인 버터, 다진마늘, 연유, 마요네즈, 파슬리를 개어 둡니다.', time: 10 },
      { step: 2, title: '소스 충전 및 굽기', description: '바게트 슬라이스 틈 사이사이에 소스를 숟가락이나 붓으로 넘치게 가득 바른 뒤 180°C 오븐에서 소스가 스며들도록 12분간 구워냅니다.', time: 20 }
    ],
    tips: [
      '연유와 마요네즈의 고소하고 달콤한 배합이 빵 속살을 소스 필링처럼 촉촉하고 눅진하게 융해시킵니다.'
    ]
  }
];

// 브라우저의 ES Module 환경이나 스크립트 로드 방식 모두 대처 가능하도록 전역 변수로 노출
if (typeof window !== 'undefined') {
  window.recipesData = recipes;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = recipes;
}
