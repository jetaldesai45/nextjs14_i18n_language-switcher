import Link from "next/link";

export default function Page() {
    return <>
        <h1>WELCOME TO HOME PAGE</h1>
        <h3>There are Pages you can visit:</h3>
        <h2 style={{ display: 'grid' }}>
            <Link href='/about'>About</Link>
            <Link href='/profile'>Profile</Link>
            <Link href='/forgot-password'>Forgot Password</Link>
            <Link href='/docs'>Catch all Segments</Link>
            <Link href='/product'>Products</Link>
        </h2></>
}