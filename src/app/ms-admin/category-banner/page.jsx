"use client"
import { useState, useEffect, useMemo } from 'react';
import BannerModal from '../../../../components/Banners/BannerModal';
import { usePostApiCall } from '@/hooks/usePostApi';
import { ADMIN_CREATE_NEW_CATEGORY_SUBCATEGORY_BANNER, GET_ALL_CATEGORY_SUBCATEGORY_BANNERS} from '@/constant';
import { useGetApiCall } from '@/hooks/useGetApi';
import AdminHomePageTable from '../../../../components/AdmiHomePage/AdminHomePageTable';
import { usePutApi } from '@/hooks/usePutApi';
import BannerLoader from '../../../../components/skeletons/BannerLoader';
import ViewAdminBanner from '../../../../components/Banners/ViewAdminBanner';
import BannerDeleteModal from '../../../../components/Banners/BannerDeleteModal';
import { useDeleteApiCall } from '@/hooks/useDeleteApi';
const BannerManagement = () => {
    const [AllBanners, setAllBanners] = useState([])
    const [selectedtitle, setSelectedTitle] = useState("")
    const [SelectedBanner, setSelectedBanner] = useState(null)
    const [selectedBannerId, setSelectedBannerId] = useState(null)
    const toggle = () => setSelectedTitle("")

    // adding new slide banner
    const { postData: AddNewSliderBanner, data, loading: AddSideBarLoading, error } = usePostApiCall(true, "Banner added successfully", toggle)
    // get all Banners
    const { apifunc: getAllSliderBanners, loading: AllBannersLoading, data: Banners } = useGetApiCall(true)
    // update banner api
    const { putData: upDateBanner, loading: updateBannerLoading } = usePutApi(true, "Banner Updated successfully", toggle)
    // Delete Banner APi
    const { deleteData: DeleteBannerFunc, loading: DeleteBannerLoading, error: DeleteBannerError } = useDeleteApiCall(true, "Banner Delete successfully", toggle)

    useEffect(() => {
        // calling get all banners api call
        getAllSliderBanners(GET_ALL_CATEGORY_SUBCATEGORY_BANNERS)
    }, [])


    useEffect(() => {
        if (Banners) {
            setAllBanners(Banners)
        }
    }, [Banners])
    //  add , update and delete the banners
    //  save bannerbanners 
    const OnSaveBanner = async (initialData) => {
        // calling api
        const formattedData = {
            "title": initialData.title,
            "desc": initialData.desc,
            "display_order": initialData.display_order,
            "image": initialData.image.imgSrc, // or empty string if you prefer
            "mobile_image": initialData.mobile_image.imgSrc, // or empty string
            "link": initialData.link, // assuming you want to use link_suffix as link
            "is_active": initialData.is_active,
            "created_at": new Date().toISOString(), // current timestamp
            "created_by": 1 // assuming a default user ID
        };

        const formData = new FormData();
        // Add simple fields
        formData.append('title', formattedData.title);
        formData.append('desc', formattedData.desc);
        formData.append('display_order', formattedData.display_order.toString());
        formData.append('link', formattedData.link);
        formData.append('is_active', formattedData.is_active.toString());
        formData.append('created_at', formattedData.created_at);
        formData.append('created_by', formattedData.created_by.toString());
        // Add image files if they exist
        if (initialData.image.file) {
            formData.append('image', initialData.image.file);
        }

        if (initialData.mobile_image.file) {
            formData.append('mobile_image', initialData.mobile_image.file);
        }
        let addedBanner = await AddNewSliderBanner(ADMIN_CREATE_NEW_CATEGORY_SUBCATEGORY_BANNER, formData, true)
        if (addedBanner) {
            let newArr = [...AllBanners, addedBanner]
            setAllBanners(newArr)

        }
    }


    // update banner

    const updateBanner = async (initialData) => {

        const formattedData = {
            "title": initialData.title,
            "desc": initialData.desc,
            "display_order": initialData.display_order,
            "image": initialData.image.imgSrc, // or empty string if you prefer
            "mobile_image": initialData.mobile_image.imgSrc, // or empty string
            "link": initialData.link, // assuming you want to use link_suffix as link
            "is_active": initialData.is_active,
            "updated_at": new Date().toISOString(), // current timestamp
            "updated_by": 1 // assuming a default user ID
        };
        const formData = new FormData();
        // Add simple fields
        formData.append('title', formattedData.title);
        formData.append('desc', formattedData.desc);
        formData.append('display_order', formattedData.display_order.toString());
        formData.append('link', formattedData.link);
        formData.append('is_active', formattedData.is_active.toString());
        formData.append('updated_at', formattedData.updated_at);
        formData.append('updated_by', formattedData.updated_by.toString());
        // Add image files if they exist
        if (initialData.image.file) {
            formData.append('image', initialData.image.file);
        }

        if (initialData.mobile_image.file) {
            formData.append('mobile_image', initialData.mobile_image.file);
        }

        let isUpdate = await upDateBanner(`${GET_ALL_CATEGORY_SUBCATEGORY_BANNERS}${selectedBannerId}/update/`, formData, true)

        if (isUpdate) {
            //  need to updte

            setAllBanners((arr) => {
                return arr.map((ele) => {
                    if (ele?.id === selectedBannerId) {
                        return { ...isUpdate, id: selectedBannerId }
                    }
                    else {
                        return { ...ele }
                    }
                })
            })
        }

    }


    // delete Banner

    const DeleteBanner = async (banner) => {
        let isDeleted = await DeleteBannerFunc(`${GET_ALL_CATEGORY_SUBCATEGORY_BANNERS}${selectedBannerId}/delete/`)
        if (isDeleted) {
            setAllBanners((arr) => {
                return arr.filter((b) => {
                    return b.id !== selectedBannerId
                })
            })
        }
    }

    const Components = [
        {
            title: "add_banner",
            comp: <BannerModal
                toggle={toggle}
                isToUpdate={false}
                AddnewBanner={true}
                onAddNewBanner={OnSaveBanner}
                loading={AddSideBarLoading} />
        },
        {
            title: "update_banner",
            comp: <BannerModal
                toggle={toggle}
                isToUpdate={true}
                PreData={SelectedBanner}
                onUpdateBanner={updateBanner}
                loading={updateBannerLoading} />

        },
        {
            title: "delete_banner",
            comp: <BannerDeleteModal
                toggle={toggle}
                BannerName={SelectedBanner?.title}
                handleConfirm={DeleteBanner}
                loading={DeleteBannerLoading} />
        },
        {
            title: "view_banner",
            comp: <ViewAdminBanner
                bannerData={SelectedBanner}
                toggle={toggle} />
        }
    ]

    const ReturnComponent = (title) => {
        let compoent = Components.find(ele => ele.title === title)

        if (!compoent) {
            return <></>
        }
        return compoent?.comp
    }


    if (AllBannersLoading) {
        return (
            <BannerLoader />
        )
    }


    return (
        <>

            <AdminHomePageTable
                AllBanners={AllBanners}
                title={"Category Subcategory Banners Management"}
                addBanner={() => {
                    setSelectedTitle("add_banner")
                }}
                onEdit={(banner) => {
                    setSelectedTitle("update_banner")
                    setSelectedBannerId(banner?.id)
                    setSelectedBanner(banner)
                }}
                onView={(banner) => {
                    setSelectedTitle("view_banner")
                    setSelectedBanner(banner)
                }}
                onDelete={(banner) => {
                    setSelectedTitle("delete_banner")
                    setSelectedBannerId(banner?.id)
                    setSelectedBanner(banner)
                }}
            />
            {
                ReturnComponent(selectedtitle)
            }
        </>
    );
};

export default BannerManagement;