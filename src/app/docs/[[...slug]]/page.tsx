export default function Docs({ params }: {
    params: {
        slug: string[];
    };
}) {
    if (params.slug?.length === 2) {
        return (<h1>
            View Review of {params.slug[0]} and concept of {params.slug[1]}
        </h1>)

    }
    else if (params.slug?.length === 1) {
        return (
            <h1>
                View Review of {params.slug[0]}
            </h1>)
    }
    return (
        <h1>Welcome Docs Page</h1>
    )
}
//for optional catch segment add one more square bracket instead of one
// for ex. [[...slug]]