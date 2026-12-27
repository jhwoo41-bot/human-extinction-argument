# 인류의 끝은 인류 때문일까

인류가 멸종한다면 그 원인이 자연일지 인류 자신일지를 단순한 확률 모델로 따져 본 논증입니다. 숫자를 직접 바꿔 볼 수 있습니다.

**직접 해 보기:** https://jhwoo41-bot.github.io/human-extinction-argument/

![미리보기](preview.png)

## 결론

인류가 스스로 만든 위험을 줄이지 못한다면, 끝은 인류 때문일 가능성이 높습니다. **수학적 증명이 아니라 조건이 붙은 논증입니다.**

| 가정 | 2100년까지 멸종 확률 | 자연 멸종 상한(1년) | 인류가 원인일 몫 |
|---|---|---|---|
| 전문가 추정 | 6% | 87,000분의 1 | 약 99% |
| 예측 고수 추정 | 1% | 87,000분의 1 | 약 91% |
| 가장 불리한 조합 | 1% | 14,000분의 1 | 약 45% (주장이 성립하지 않음) |

전문가 추정을 그대로 써도, 인류가 스스로 끝날 확률이 절반을 넘으려면 위험이 약 900년 동안 줄지 않아야 합니다.

## 한계

- 멸종 확률은 측정값이 아니라 사람들의 추정입니다.
- 두 원인이 해마다 일정한 비율로, 서로 독립해 일어난다고 가정했습니다.
- 출처는 원문 전체가 아니라 검색 요약으로 확인했습니다.
- AI(Claude, Anthropic)가 작성했고 전문가 검토를 받지 않았습니다.

## 파일

- `index.html`: 논증과 계산기
- `model.js`: 계산식
- `test.js`: 계산식과 모의실험 대조 (`node test.js`)

## 출처

- [Snyder-Beattie, Ord, Bonsall (2019)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6667434): 자연 멸종 확률의 상한
- [Ezra Karger 인터뷰](https://80000hours.org/podcast/episodes/ezra-karger-forecasting-existential-risks/): 2022년 예측 대회의 멸종 확률 추정

## English summary

A simple competing-hazards model asking whether humanity's end would more likely be human-caused or natural. If human-made risk does not fall, the human share is about 99% using expert estimates, 91% using superforecaster estimates, and 45% under the least favourable inputs, where the claim fails. This is a conditional argument, not a proof. Written with AI and not expert reviewed.
