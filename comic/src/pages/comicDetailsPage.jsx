import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import { getComic } from '../api/comic-api';

function ComicDetailsPage() {
    const { id } = useParams();

    const [comic, setComic] = useState(null);

    useEffect(() => {
       getComic(id).then(result => {
        setComic(result);
    });
    }, [id]);

    if (!comic) {
    return <Typography>Loading comic...</Typography>;
}
    return (
    <Container maxWidth="md">
        <Typography variant="h4" sx={{ mb: 3 }}>
            {comic.title}
        </Typography>

        <Typography>
            Issue Number: {comic.issueNumber}
        </Typography>

        <Typography>
            Publisher: {comic.publisher}
        </Typography>

        <Typography>
            Writer: {comic.writer}
        </Typography>

        <Typography>
            Genre: {comic.genre}
        </Typography>

        <Typography>
            Release Year: {comic.releaseYear}
        </Typography>

        <Typography>
            Status: {comic.read ? 'Read' : 'Unread'}
        </Typography>
    </Container>

);


}


export default ComicDetailsPage;