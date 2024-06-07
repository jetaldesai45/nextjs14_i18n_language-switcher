import { Metadata } from "next"

type Props = { params: { productId: string } }

export const generateMetadata = async ({ params, }: Props): Promise<Metadata> => {
    const title = await new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Product ${params?.productId}`)
        }, 100)
    })
    return {
        title: `${title}`
    }
}

export default function Page({ params }: Props) {
    return <h1>Products Details: {params.productId}</h1>
}
