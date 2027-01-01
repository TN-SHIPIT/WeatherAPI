
let pointer=2
export async function fetchImage(cityParam){
    try {
    const query = new URLSearchParams({
        query: cityParam,
        per_page: '10',
        page: String(pointer),
    })
    const jsonResponse = await fetch(`/unsplash/search/photos?${query}`)
    if(!jsonResponse.ok){
        const errorText = await jsonResponse.text()
        throw new Error(`Unable to fetch image: ${jsonResponse.status} ${errorText}`)
    }
    const response=await jsonResponse.json()
    console.log(response)

    }
    catch(error){
        console.error(error)
    }


}