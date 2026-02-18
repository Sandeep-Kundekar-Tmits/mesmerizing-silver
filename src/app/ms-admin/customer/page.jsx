"use client";
import React, { useState, useEffect } from "react";
import { Container } from "reactstrap";
import AdminUserTable from "../../../../components/AdmiHomePage/AdminUserTable";
import { useGetApiCall } from "@/hooks/useGetApi";
import { GET_ADMIN_USER_LIST } from "@/constant";
const CustomerManagement = () => {

  const [UserList, setUserList] = useState([])
  const [ProductsCount, setProductsCount] = useState(0)
  // defining the get customer list api
  const { apifunc: GetUserList, data: Userdata, loading: UserLoading } = useGetApiCall(true)
  const { apifunc: GetUserNextList, data, loading: UsernextLoading } = useGetApiCall(true)

  const loadMoreUsers = async () => {
    if (Userdata?.next) {
      let data = await GetUserNextList(Userdata?.next)
      if (data) {
        setUserList([...UserList, ...data?.results])
      }
    }
  }

  useEffect(() => {
    //  calling the get  customer list api
    GetUserList(GET_ADMIN_USER_LIST)
  }, [])

  useEffect(() => {
    if (Userdata) {
      setUserList(Userdata.results)
      setProductsCount(Userdata?.count)
    }

  }, [Userdata])
  return (
    <Container fluid className="py-3" >
      <h3 className="mb-2 text-start">Customer Management</h3>
      <AdminUserTable users={UserList}
        totalcount={ProductsCount}
        loadMoreUsers={loadMoreUsers}
        loading={UsernextLoading} />
    </Container>
  );
};

export default CustomerManagement;