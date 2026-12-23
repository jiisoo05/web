# 별빛 아카이브 – 명조 이미지 자료
**기준:** 2026-12-15, 3.8 버전까지 Encore.moe 한국어 목록. 출시 전 4.0 안나·루시엘 제외. 방랑자의 속성·형태 ID는 따로 나눴어요. 일부 아이콘은 게임에서 여러 이름이 같은 이미지를 공유합니다. 회절 방랑자 데이터 1502의 스킬은 출처가 빈 목록이라 같은 속성의 1501 폴더를 참조하세요.
- `character/<한국어 이름>__<ID>/` : 공식 게임 리소스의 목록 아이콘, 일러스트, 편성 카드. 없는 구분은 다른 이미지를 대신 넣지 않았어요.
- `skill/<한국어 이름>__<ID>/` : 각 공명자의 기본 공격, 공명 스킬, 회로·해방, 변주·반주, 고유 스킬 등 공개 목록의 아이콘. 기본 공격 등의 공용 아이콘은 원본과 동일하게 공유합니다.
- `weapon/<무기종류>/` : 무기 아이콘.
- `etc/` : 에코, 에코 세트, 돌파·육성 및 기본 재료, 원소·무기 종류·등급, 공명 체인, 스킬 트리 아이콘. 퀘스트/이벤트 자산 및 모든 소비 아이템의 전수 목록은 아닙니다.
- `manifest.json` : 사이트용 이름 ↔ 상대경로 및 출처. `image-index.csv` : 엑셀 검색용 목록. `missing-images.csv` : 소스가 제공했으나 내려받지 못한 이미지.
- 압축본이 여러 개면 같은 위치에 각각 풀어 `wuwa` 폴더를 합쳐 주세요. `미리보기.html`에서 이름을 검색할 수 있어요.
- 웹 카드에 적합하게 WebP로 저장했어요. 최대 긴 변 640px(일러스트), 480px(카드), 256px(목록·무기), 180~192px(스킬·에코).
- 게임 이미지 권리는 Kuro Games에 있습니다. 원본 출처를 보존했으며, 개인 학습/정리용입니다. 공개 배포할 때는 [Kuro 공식 2차 창작 가이드](https://wutheringwaves.kurogames.com/p/en/produce.html)을 따로 확인해 주세요. GitHub에는 게시하지 않았습니다.

**출처:** [Encore.moe 한국어 캐릭터 데이터](https://api-v2.encore.moe/api/ko/character) · [Kuro 공식 3.8 안내](https://wutheringwaves.kurogames.com/kr/main/news/detail/5784)

| 분류 | 검증 완료 파일 |
|---|---:|
| character | 181 |
| etc/echo | 296 |
| etc/echo-sets | 28 |
| etc/elements | 6 |
| etc/materials | 511 |
| etc/rarities | 2 |
| etc/resonance-chain | 386 |
| etc/skill-tree | 512 |
| etc/weapon-types | 5 |
| skill | 642 |
| weapon | 125 |

실제 이미지 2,694개, 다운로드 실패 66개. 공개 캐릭터 데이터 65개 중 상세 데이터 65개 확인.
