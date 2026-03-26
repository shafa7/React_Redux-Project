import { useEffect } from 'react'
import { fetchPhotos, fetchVideos } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'

const ResultGrid = () => {

    const dispatch = useDispatch()

    const { query, activeTab, results, loading, error } = useSelector(
        (store) => store.search
    )

    useEffect(() => {

        const getData = async () => {

            if (!query) return

            try {
                dispatch(setLoading())

                let data = []

                // PHOTOS
                if (activeTab === 'photos') {
                    const response = await fetchPhotos(query)

                    if (response?.results) {
                        data = response.results.map((item) => ({
                            id: item.id,
                            type: 'photo',
                            title: item.alt_description || 'photo',
                            thumbnail: item.alt_description || '',
                            src: item.urls?.small,
                            url:item.links.html
                        }))
                    }
                }

                // VIDEOS
                if (activeTab === 'videos') {
                    const response = await fetchVideos(query)

                    if (response?.videos) {
                        data = response.videos.map((item) => ({
                            id: item.id,
                            type: 'video',
                            title: item.user?.name || 'video',
                            thumbnail: item.image,
                            src: item.video_files?.[0]?.link,
                            url: item.url
                        }))
                    }
                }

                dispatch(setResults(data))

            } catch (err) {
                dispatch(setError(err.message || 'Something went wrong'))
            }
        }

        getData()

    }, [query, activeTab, dispatch])

    if (error) return <h1>Error: {error}</h1>
    if (loading) return <h1>Loading...</h1>

    return (
        <div className='flex justify-between w-full flex-wrap gap-6 overflow-auto px-10'>
            {results?.map((item, idx) => {
                return <div key={idx}>
                    <ResultCard item = {item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid