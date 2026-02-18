"use client"
import React, { useState, useEffect } from 'react';
import {
  Button,
} from 'reactstrap';
import ProductTable from '../../../../components/ProductManagement/ProductTable';
import PlaceholderTable from '../../../../Loaders/TableLoaderSkeleton';
import ProductForm from '../../../../components/ProductManagement/AddProduct';
import { useGetApiCall } from '@/hooks/useGetApi';
import { ADMIN_GET_PRODUCTS } from '@/constant';
import ProductViewModal from '../../../../components/ProductManagement/ProductViewModal';
import { useDeleteApiCall } from '@/hooks/useDeleteApi';
import DeleteConfirmationModal from '../../../../components/categoryManagement/DeleteConfirmationModal';

const page = ({ }) => {

  const DeleteSuccessMessage = "Product Delete Successfully"
  const [selectedTitle, setSelectedTitle] = useState("")
  const [selectedProduct, setSelectedProduct] = useState({})

  const toggle = () => { setSelectedTitle("") }
  // get all productd Details api
  const { apifunc: getProducts, data: productData, error, loading } = useGetApiCall(true) // true allow to pass the  token
  // delete Product api
  const { deleteData, loading: DeleteLoading } = useDeleteApiCall(true, DeleteSuccessMessage, toggle)
  const [Products, setProducts] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  useEffect(() => {
    // get all products
    getProducts(ADMIN_GET_PRODUCTS)
  }, [])


  useEffect(() => {
    setProducts(productData)
  }, [productData])


  const ComponentsArr = [
    {
      title: "add_product",
      comp: <ProductForm toggle={toggle} onSubmit={(Product) => {
        setProducts([...productData, Product?.data])
      }} />
    },
    {
      title: "delete_product",
      comp: <DeleteConfirmationModal
        toggle={toggle}
        loading={DeleteLoading}
        // categoryName={Products?.find(ele => ele?.id === selectedId)}
        handleDelete={async () => {
          // api calling
          let isDeletd = await deleteData(`${ADMIN_GET_PRODUCTS}${selectedId}/delete/`)
          if (isDeletd) {
            setProducts((arr) => {
              // dynamic update the product list
              return arr.filter((ele) => {
                return ele?.id !== selectedId
              })
            })
          }
        }} />
    },
    {
      title: "view_product",
      comp: <ProductViewModal
        toggle={toggle}
        product={selectedProduct}
        productId={selectedProduct?.id} />
    },
    {
      title: "update_product",
      comp: <ProductForm
        UpdateId={selectedProduct?.id}
        toggle={toggle}
        isUpdate={true}
        initialData={selectedProduct}
        updateProduct={(product) => {
          setProducts((arr) => {
            return arr.map((ele) => {
              if (ele?.id === product?.data?.id) {
                return {
                  ...product?.data
                }
              }
              else {
                return {
                  ...ele
                }
              }
            })
          })
        }} />
    }

  ]


  const ReturnPopuos = (title) => {
    const comp = ComponentsArr.find((ele) => ele?.title === title)
    if (!comp) {
      return <></>
    }
    return comp.comp
  }




  // delete product 

  const DeleteProduct = async (id) => {
    setSelectedId(id)
    setSelectedTitle("delete_product")
  }

  return (
    <div className='mt-4'>
      <div className="d-flex container-fluid justify-content-between">
        <h3>Category Management</h3>
        <Button color="primary" size="lg" type="button" onClick={() => {
          setSelectedTitle("add_product")
        }} className="rounded btn-solid">
          Add Product
        </Button>


        {/*  add Category model popup and other popups */}

        {
          ReturnPopuos(selectedTitle)
        }
      </div>
      {/* <TabProvider tabs={tabData} /> */}
      {
        loading ? <PlaceholderTable /> :
          <ProductTable
            products={Products}
            onProductView={(id, product) => {
              setSelectedProduct(product)
              setSelectedTitle("view_product")
            }}
            onUpdateProduct={(product, productId) => {
              setSelectedProduct(product)
              setSelectedTitle("update_product")
            }}
            onDeleteProduct={DeleteProduct}
          />
      }


    </div>
  );
};

export default page;