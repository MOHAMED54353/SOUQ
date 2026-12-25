import Hero from "../Components/Hero";
import CategoryShowcase from "../Components/CategoryShowcase";
import FeaturedProducts from "../Components/FeaturedProducts";
import PromoBanner from "../Components/PromoBanner";
import SpecialOffers from "../Components/SpecialOffers";
import NewArrivals from "../Components/NewArrivals";
import BrandMarquee from "../Components/BrandMarquee";
import WhyChoose from "../Components/WhyChoose";

const Home = () => {
    return (
        <>
            <Hero />
            <CategoryShowcase />
            <FeaturedProducts />
            <PromoBanner />
            <SpecialOffers />
            <NewArrivals />
            <BrandMarquee />
            <WhyChoose />
        </>
    );
};
export default Home;