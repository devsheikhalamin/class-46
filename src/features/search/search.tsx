import { IoMdSearch } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";


function Search() {
    return (
        <div className="w-full h-screen fixed top-0 left-0 bg-white/60 z-10 flex justify-center items-center">
            <div className="w-[320px] p-7 bg-white rounded-md">
                <div className="relative">
                    <IoMdSearch className="absolute top-2" />
                    <input className="w-full pl-5 focus:outline-0" type="search" placeholder="" />
                    <IoCloseCircle className="absolute top-1.5 right-0" />
                </div>
            </div>
        </div>);
}

export default Search;