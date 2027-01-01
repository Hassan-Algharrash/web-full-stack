import Comic from '../components/Comic';
import AddComicForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getComics, addComic, deleteComic, updateComic } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function ComicsPage() {

  const [comicState, setComicState] = useState({ comics: [] });

  useEffect(() => {
    getComics().then(comics => {
      setComicState({ comics: comics });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    issueNumber: "",
    publisher: "",
    writer: "",
    genre: "",
    releaseYear: ""
  });

  //console.log(formState);

  const readHandler = (comicIndex) => {
    const comics = [...comicState.comics];
    comics[comicIndex].read = !comics[comicIndex].read;
    updateComic(comics[comicIndex]);
    setComicState({ comics });
  }

  const deleteHandler = (comicIndex) => {
    const comics = [...comicState.comics];
    const id = comics[comicIndex]._id;
    comics.splice(comicIndex, 1);
    deleteComic(id);
    setComicState({ comics });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "issueNumber":
        form.issueNumber = event.target.value;
        break;
      case "publisher":
        form.publisher = event.target.value;
        break;
      case "writer":
        form.writer = event.target.value;
        break;
      case "genre":
        form.genre = event.target.value;
        break;
      case "releaseYear":
        form.releaseYear = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const comics = comicState.comics ? [...comicState.comics] : [];
    const form = { ...formState };
    const newComic = await addComic(form);
    comics.push(newComic);
    setComicState({ comics });
  }

  return (
    <>
      {/* Comic Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {comicState.comics.map((comic, index) => (
            <Comic
              id={comic._id}
              title={comic.title}
              issueNumber={comic.issueNumber}
              publisher={comic.publisher}
              writer={comic.writer}
              genre={comic.genre}
              releaseYear={comic.releaseYear}
              read={comic.read}
              key={comic._id}
              markRead={() => readHandler(index)}
              deleteComic={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Comic Card Grid */}

      {/* Footer - Add Comic Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddComicForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default ComicsPage;