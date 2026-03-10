function Navbar(){

return(

<nav className="flex justify-between items-center px-12 py-6">

<div className="text-2xl font-bold text-green-700">
Olive
</div>

<div className="hidden md:flex gap-8 text-gray-600">
<a href="#">Solutions</a>
<a href="#">Features</a>
<a href="#">Pricing</a>
<a href="#">Blog</a>
<a href="#">Restaurants</a>
<a href="#">Food</a>
</div>

<div className="flex gap-4 items-center">
<button className="text-gray-600">
Sign in
</button>

<button className="bg-green-800 text-white px-4 py-2 rounded-full">
Get Olive →
</button>
</div>

</nav>

)

}

export default Navbar