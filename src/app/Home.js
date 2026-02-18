import Image from "next/image"
import { Suspense } from "react"
import jewelleryBannerImg from "../../public/designer-collection.jpg"
import { GET_ALL_OFFERS_BANNERS, GET_HOME_CATEGORY_IOCONS, GET_HOME_FEATURED_PRODUCTS, GET_MAIN_GRRID_BANNERS, GET_TOP_COLLECTIONS, MAIN_HOME_SLIDER } from '@/constant'
import Banner from '../../components/Home/Banner'
import GridComponent from '../../components/Home/GridComponent'
import Category from '../../components/Home/Category'
import CollectionSlider from '../../components/Home/CollectionSlider'
import ServiceSection from '../../components/Service/ServiceSection'
import Instagram from '../../components/Instagram'
import { get, post } from "@/utilities/ssrUtilites"
import SkeletonLoader from "../../components/skeletons/HomeSliderLoader"
import GridCategoryLoadingSkeleton from "../../components/skeletons/GridCategoryLoadingSkeleton"
import OfferBanners from "../../components/Home/OfferBanners"
import JewelryCategorySkeleton from "../../components/skeletons/JewelryCategorySkeleton"



export default async function Home() {
    const [GetHomeSlider, GetGridBanners, GetOfferBanners, GetHomeIcons, TopCollections, FeaturedCategories] = await Promise.all([
        get(MAIN_HOME_SLIDER),
        get(GET_MAIN_GRRID_BANNERS),
        get(GET_ALL_OFFERS_BANNERS),
        get(GET_HOME_CATEGORY_IOCONS),
        post(GET_TOP_COLLECTIONS, {}),
        post(GET_HOME_FEATURED_PRODUCTS, {})
    ]);
    return (
        <main className="pb-0 mb-0">
            <Suspense fallback={<SkeletonLoader />}>
                <Banner banners={GetHomeSlider || null} />
            </Suspense>
            <Suspense fallback={<GridCategoryLoadingSkeleton />}>
                <GridComponent banners={GetGridBanners || null} />
            </Suspense>
            <Suspense fallback={<JewelryCategorySkeleton />}>
                <div className="bg-white ">
                    <Category categories={GetHomeIcons} />
                </div>
            </Suspense>

            <Suspense>
                {/* top Collections */}
                <CollectionSlider
                    isDirection={false}
                    heading={"Top Collections"}
                    isViewAll={false}
                    data={TopCollections}
                />
            </Suspense>
            <Suspense>
                {FeaturedCategories.map((section, index) => {
                    if (section?.products?.length >= 1) {
                        let bgColor = (index) % 2 === 0 && "white"
                        let isDirection = (index) % 2 === 0
                        return (
                            <CollectionSlider
                                isDirection={isDirection}
                                key={`${section.category}-${index}`}
                                heading={section.category}
                                isViewAll={false}
                                bg_color={bgColor}
                                data={section.products}
                            />
                        )
                    }
                })}
            </Suspense>
            {/* <div className="w-full bg-white">
                <Image
                    src={jewelleryBannerImg}
                    alt="Designer Jewellery Collection"
                    // width={1920}  // Set actual image width (adjust to your image's aspect ratio)
                    height={300}  // Set actual image height
                    className="w-100 h-auto object-cover"  // Better responsive handling
                    priority={true}  // Only for above-the-fold images
                    quality={85}  // Optimize image quality
                    placeholder="blur"  // Add if you have a blurDataURL
                // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"  // Responsive sizing
                />
            </div> */}
            <OfferBanners offerBanners={GetOfferBanners} />

            <ServiceSection layoutClass="section-b-space bg-white pt-4 pb-0  m-0" />
            {/* <Instagram type="fashion" /> */}
        </main>
    )
}
