import { useMemo } from "react"
import { Cover } from "./component/cover"
import { Location } from "./component/location"
import "./App.scss"
import { BGEffect } from "./component/bgEffect"
import { Invitation } from "./component/invitation"
import { Calendar } from "./component/calendar"
import { Gallery } from "./component/gallery"
import { Information } from "./component/information"
import { LazyDiv } from "./component/lazyDiv"
import { ShareButton } from "./component/shareButton"
import {
  FriendsInvitationMain,
  FriendsInvitationSub,
  FriendsDonation,
} from "./component/friendsInvitation"

/**
 * 메인 애플리케이션 컴포넌트입니다.
 * URL에 ?to=friends 가 있으면 본식 내용 + 친구 식사 초대장을,
 * ?to=company 가 있으면 본식 내용 중 위치 정보를 제외한 초대장을,
 * 없으면 일반 본식 청첩장을 보여줍니다.
 */
function App() {
  // 브라우저 주소창의 쿼리스트링 확인
  const target = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get("to")
  }, [])

  const isFriendsPage = target === "friends"
  const isCompanyPage = target === "company"

  return (
    <div className="background">
      {/* 눈 내리는 배경 효과 */}
      <BGEffect />
      
      <div className="card-view">
        {isFriendsPage ? (
          /* 친구 전용 청첩장 (?to=friends 로 접속 시): Invitation 제거 및 한 블록씩 앞으로 당김 */
          <>
            <LazyDiv className="card-group">
              <Cover />
              <Calendar />
            </LazyDiv>

            <LazyDiv className="card-group">
              <Gallery />
              <FriendsInvitationMain />
            </LazyDiv>

            <LazyDiv className="card-group">
              <FriendsInvitationSub />
              <FriendsDonation />
            </LazyDiv>

            <ShareButton />
          </>
        ) : isCompanyPage ? (
          /* 직장 동료 전용 (?to=company 로 접속 시, Location 제외) */
          <>
            <LazyDiv className="card-group">
              <Cover />
              <Invitation />
            </LazyDiv>

            <LazyDiv className="card-group">
              <Calendar />
              <Gallery />
            </LazyDiv>

            <LazyDiv className="card-group">
              <Information />
            </LazyDiv>

            <ShareButton />
          </>
        ) : (
          /* 일반 본식 청첩장 전체 화면 */
          <>
            <LazyDiv className="card-group">
              <Cover />
              <Invitation />
            </LazyDiv>

            <LazyDiv className="card-group">
              <Calendar />
              <Gallery />
            </LazyDiv>

            <LazyDiv className="card-group">
              <Location />
              <Information />
            </LazyDiv>

            <ShareButton />
          </>
        )}
      </div>
    </div>
  )
}

export default App
