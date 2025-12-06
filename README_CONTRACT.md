# 스마트 컨트랙트 연결 가이드

## 설정 방법

### 1. 환경 변수 설정

`.env.local` 파일에 스마트 컨트랙트 주소를 추가하세요:

```env
NEXT_PUBLIC_MARKET_CONTRACT_ADDRESS=0xYourContractAddress
```

### 2. 컨트랙트 ABI 수정

`config/contract.ts` 파일의 `MARKET_CONTRACT_ABI`를 실제 스마트 컨트랙트의 ABI로 교체하세요.

### 3. 컨트랙트 함수 요구사항

스마트 컨트랙트는 다음 함수들을 구현해야 합니다:

#### `buyShares`
- **타입**: `payable`
- **입력**:
  - `marketId` (uint256): 마켓 ID
  - `outcomeId` (uint256): 선택지 ID (0 = Yes, 1 = No)
  - `amount` (uint256): 구매할 금액 (wei)
- **출력**: `shares` (uint256): 구매한 주식 수

#### `sellShares`
- **타입**: `nonpayable`
- **입력**:
  - `marketId` (uint256): 마켓 ID
  - `outcomeId` (uint256): 선택지 ID
  - `shares` (uint256): 판매할 주식 수
- **출력**: `amount` (uint256): 받을 금액 (wei)

#### `getPrice`
- **타입**: `view`
- **입력**:
  - `marketId` (uint256): 마켓 ID
  - `outcomeId` (uint256): 선택지 ID
- **출력**: `price` (uint256): 현재 가격 (wei 단위, 1 ETH = 1.0)

#### `getUserShares`
- **타입**: `view`
- **입력**:
  - `user` (address): 사용자 주소
  - `marketId` (uint256): 마켓 ID
  - `outcomeId` (uint256): 선택지 ID
- **출력**: `shares` (uint256): 사용자가 보유한 주식 수

## 사용 방법

1. 지갑 연결: 헤더의 "Connect Wallet" 버튼을 클릭하여 지갑을 연결합니다.
2. 마켓 선택: Markets 페이지에서 거래할 마켓을 선택합니다.
3. 거래:
   - **Buy**: Yes 또는 No를 선택하고 구매할 금액을 입력한 후 "Trade" 버튼을 클릭합니다.
   - **Sell**: 보유한 주식을 판매하려면 "Sell" 탭으로 전환하고 판매할 주식 수를 입력합니다.

## 주의사항

- 모든 금액은 ETH 단위로 입력되며, 컨트랙트에서는 wei로 변환됩니다.
- 트랜잭션은 세폴리아 테스트넷에서 실행됩니다.
- 가스비가 필요하므로 지갑에 충분한 ETH가 있어야 합니다.
- 트랜잭션 상태는 Etherscan 링크를 통해 확인할 수 있습니다.

