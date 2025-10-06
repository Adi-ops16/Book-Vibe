import { toast } from "react-toastify"

const getStoredBook = () => {
    const StoredBookSTR = localStorage.getItem("readList")
    if (StoredBookSTR) {
        const storedBookData = JSON.parse(StoredBookSTR)
        return storedBookData
    } else {
        return []
    }
}
const getWishListBook = () => {
    const wishListBookSTR = localStorage.getItem("WishList")
    if (wishListBookSTR) {
        const storedBookData = JSON.parse(wishListBookSTR)
        return storedBookData
    } else {
        return []
    }
}

const addToReadList = id => {
    const storedBookData = getStoredBook()
    if (storedBookData.includes(id)) {
        toast.error("Book Already Exist")
        return
    } else {
        storedBookData.push(id)
        const data = JSON.stringify(storedBookData)
        localStorage.setItem("readList", data)
    }
}
const addToWishlist = id => {
    const storedBookData = getWishListBook()
    if (storedBookData.includes(id)) {
        toast.error("Book Already added to Wishlist")
        return
    } else {
        storedBookData.push(id)
        const data = JSON.stringify(storedBookData)
        localStorage.setItem("WishList", data)
    }
}

export { addToReadList, addToWishlist, getStoredBook, getWishListBook };