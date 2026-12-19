// Each stop references its itinerary block and the approximate map position.
const routeDays = [
  [
    [
      0,
      "桃園機場",
      25.078,
      121.233
    ],
    [
      0,
      "西門町意舍",
      25.0451,
      121.5058
    ],
    [
      1,
      "富善雞湯麵",
      25.0448,
      121.5048
    ],
    [
      2,
      "阿宗麵線",
      25.0433,
      121.5075
    ],
    [
      3,
      "雪王冰淇淋",
      25.0448,
      121.5111
    ],
    [
      4,
      "大聯盟棒壘球打擊場",
      25.0437,
      121.5058
    ],
    [
      5,
      "回意舍休息",
      25.0451,
      121.5058
    ],
    [
      6,
      "馬辣南京店",
      25.052,
      121.5435
    ],
    [
      7,
      "西門町意舍",
      25.0451,
      121.5058
    ]
  ],
  [
    [
      0,
      "阿義魯肉飯",
      25.0385,
      121.4981
    ],
    [
      1,
      "硫磺 Sulfur",
      25.0406,
      121.5517
    ],
    [
      2,
      "台北101 購物中心",
      25.0334,
      121.5648
    ],
    [
      3,
      "承繼 CHENG JI",
      25.0334,
      121.5648
    ],
    [
      4,
      "香堤大道",
      25.0358,
      121.5667
    ],
    [
      5,
      "DREAM PLAZA・卡夫卡",
      25.039,
      121.5655
    ],
    [
      6,
      "台北101 史努比燈飾",
      25.0334,
      121.5648
    ],
    [
      7,
      "遠東Garden City",
      25.0422,
      121.561
    ],
    [
      8,
      "皇家巴黎成都會館",
      25.0428,
      121.5049
    ]
  ],
  [
    [
      0,
      "BREAD, ESPRESSO & 西門店",
      25.041,
      121.509
    ],
    [
      1,
      "赤峰街／心中山",
      25.0551,
      121.5204
    ],
    [
      2,
      "鼎泰豐南西店",
      25.0524,
      121.521
    ],
    [
      4,
      "Rayya Treats 松山店",
      25.058,
      121.567
    ],
    [
      5,
      "阿財蔬菜羊肉爐",
      25.0491,
      121.529
    ],
    [
      6,
      "寧夏夜市",
      25.056,
      121.5155
    ]
  ],
  [
    [
      0,
      "山豬蛋餅",
      25.065,
      121.524
    ],
    [
      1,
      "阿城鵝肉・吉林二店",
      25.0588,
      121.5303
    ],
    [
      2,
      "0km 山物所",
      25.0259,
      121.5269
    ],
    [
      3,
      "永康街",
      25.0306,
      121.5299
    ],
    [
      4,
      "饗 A Joy",
      25.0334,
      121.5648
    ],
    [
      5,
      "西門町意舍",
      25.0451,
      121.5058
    ]
  ],
  [
    [
      0,
      "味鼎西門",
      25.0458,
      121.5089
    ],
    [
      1,
      "詹記西門大世界",
      25.0391,
      121.5046
    ],
    [
      2,
      "西門町意舍取行李",
      25.0451,
      121.5058
    ],
    [
      2,
      "台北車站高鐵",
      25.0478,
      121.517
    ],
    [
      3,
      "華泰名品城",
      25.0151,
      121.2138
    ],
    [
      4,
      "機捷 A18",
      25.0135,
      121.2147
    ],
    [
      5,
      "桃園機場",
      25.078,
      121.233
    ]
  ]
];
let routeMap;
let routeLayer;
let mapDay = 0;
let lastItineraryDay = 0;
function mapButton(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', action);
  return button;
}
function drawRoute(day) {
  mapDay = day;
  if (!routeMap) {
    routeMap = L.map('route-map', {scrollWheelZoom:false});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(routeMap);
    routeLayer = L.layerGroup().addTo(routeMap);
  }
  routeMap.invalidateSize();
  routeLayer.clearLayers();
  const stops = routeDays[day];
  const points = stops.map(stop => [stop[2],stop[3]]);
  const days = document.querySelector('#map-days');
  const list = document.querySelector('#map-stops');
  const detail = document.querySelector('#map-detail');
  days.replaceChildren();
  list.replaceChildren();
  routeDays.forEach((_,i) => {
    const button = mapButton('12/' + (19+i), () => drawRoute(i));
    button.setAttribute('aria-pressed', String(i === day));
    days.append(button);
  });
  L.polyline(points,{color:'#ad4c19',dashArray:'6 8',weight:3}).addTo(routeLayer);
  const blocks = document.querySelectorAll('#d' + (day+1) + ' .stop');
  const markers = [];
  function selectStop(i, zoom) {
    const [block,name,,,linkIndex=0] = stops[i];
    const content = blocks[block];
    const link = document.createElement('a');
    link.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name+' 台灣');
    const original = content.querySelectorAll('.maps a')[linkIndex];
    if (original && !['桃園機場','回意舍休息','西門徒步區','西門町意舍取行李'].includes(name)) link.href = original.href;
    link.textContent = '在 Google Maps 開啟';
    const heading = document.createElement('h3');
    heading.textContent = (i+1) + ' · ' + name;
    detail.replaceChildren(heading,content.querySelector('.transit').cloneNode(true),link);
    [...list.children].forEach((button,j) => button.setAttribute('aria-pressed',String(j===i)));
    markers.forEach((marker,j) => {
      marker.getElement().classList.toggle('selected-pin',j===i);
      marker.setZIndexOffset(j===i ? 1000 : 0);
    });
    if (zoom) routeMap.setView(points[i],15);
  }
  stops.forEach((stop,i) => {
    const marker = L.marker(points[i],{title:stop[1],alt:stop[1],icon:L.divIcon({
      className:'number-pin',html:String(i+1),iconSize:[30,30],iconAnchor:[15,15]
    })}).addTo(routeLayer);
    marker.on('click',() => selectStop(i,true));
    markers.push(marker);
    list.append(mapButton((i+1)+' · '+stop[1],() => selectStop(i,true)));
  });
  function fitRoute() {routeMap.fitBounds(points,{padding:[28,28],maxZoom:15});}
  days.append(mapButton('顯示全日路線',fitRoute));
  fitRoute();
  selectStop(0,false);
}
