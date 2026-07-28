import PromoBanner from "./PromoBanner";
import HeaderSection from "./HeaderSection";
import CurveDivider from "./CurveDivider";
import TrendingNow from "./TrendingNow";
import ReasonsToJoin from "./MoreReasonToJoin";
import FAQ from "./FAQ";
import Footer from "./Footer";
import "./Home.css";

function Home() {
  const trendingImages = [
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABfyqIlFZEKVpZg2BIum8uvOk2cx17PiJ3OmxPmdOzA-As1rWN2G9GFJxEbBX1qntpbIdLW13bTNnyg1LX1QHQuNgmUDsSyHENYk8tMktae6BxkDMUejWwv-eaR1h2G-luEBr.webp?r=6f7",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABWQnjEgoKoL20AK_MX_UXqWOqwvyE2a7W5yThmnL5CWSUMm6-YTio7Kh-mYcxjprRrLQcGzfm5KgRzXmJbz8kCmYXDlkq4d_YrH8kCGGS3b6RA3T7F65C1146Yuk4Vn7ziWj.webp?r=6b0",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABRHEcpZrJWcGzHq1AkgW7B8aDNiXEqlU9JBHEwHiXFTEQ8fXNl14SJJMQJYMweSLASaAFxBjCZUrsnZ2DCoViO0dcfgJvky0pYY.webp?r=d8e",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABV634RJ705XipxQXbUOmWTlPM6NMLGOMgv8O6-1mpxjUiHuGTO8aU_smM_58vn7E3eNAHVvWJq0PdI-Nfb186hH-lCfPKhOAdpg.webp?r=92a",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdCNdKR9dgupDlDI12eOrjd3d1uHJXGw537qUxGjCrEHiyDqJ5OIPTEP107q4e-qLJERuWreYp5bF7t5BxNEI7SfZhIY3p_Sp4w.webp?r=434",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABYMJOpwnAZIoMUgOROfg4f5HaS2Rs-vsp9ue-oVi_GpL52CBKfYbmqe7miOu8l3BDGv-6_r-5SsZUrBb4vPxDuKNnZotR0Un3O4Kyxh5fgqD2BnjYtqM4mKoepuEZeZrYfF5.webp?r=627",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABY63h-h1Gon9p3n_dSWmou2ZyN__EntViMFXWrNen_vEcZGZ7-_P9_z-hxdiUdzgbN83VIT29Y9tL6qEg5MJryhB2k6k1kxsyeFMlH5GvvBIqaqk_qc8LS0XezttgoZGS2hX.webp?r=58c",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABYTBfXXZ1fEcttSOA8Yp2HO-dRkow1DaudJcCQlR6RJan9ubdgm71Dklk0fJmQ8j5hMSTkegFQG_l7_NM8PhBLbR8prPoakJlK0.webp?r=bf6",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABdu2BTLzDZapIFx3LR83EP5CFJAEcfDaaAhGnIUoz9tEn-xy2K1XjaBe0Wfz0zQB8wWEI17kf-RcCKeqLsV7TsR6oZKZYjqlw34.webp?r=79f",
    "https://occ-0-2164-3466.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABcaxAOO875GJCdVuF0m1TZ3t7bpSuHTJByPn3R_IUKqnTVM3S9XmcC4-g-Ep1TblyvtA-xEjnx4TKXkxqIX8uBSLvyp-xQUUyfntLLUhwqlyTdsAomLuue-Df9gov2xymJYy.webp?r=62a"
  ];

  return (
    <div className="Body">
      <PromoBanner />
      <div style={{ paddingTop: '40px' }}>
        <HeaderSection bgImageUrl="https://assets.nflxext.com/ffe/siteui/vlv3/ffa9d590-69c5-406f-bff9-e2ced3baa6ad/web/IN-en-20260713-TRIFECTA-perspective_75c0557e-9bbb-4149-9913-b87d4d7a30b7_large.jpg" />
      </div>
      
      <div>
        <CurveDivider />
        <TrendingNow trendingImages={trendingImages} />
        <ReasonsToJoin />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
}

export default Home;