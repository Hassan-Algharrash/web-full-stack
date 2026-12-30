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
    description: "",
    deadline: "",
    priority: "Low"
  });

  //console.log(formState);

  const doneHandler = (ComicIndex) => {
    const Comics = [...ComicState.Comics];
    Comics[ComicIndex].done = !Comics[ComicIndex].done;
    updateComic(Comics[ComicIndex]);
    setComicState({ Comics });
  }

  const deleteHandler = (ComicIndex) => {
    const Comics = [...ComicState.Comics];
    const id = Comics[ComicIndex]._id;
    Comics.splice(ComicIndex, 1);
    deleteComic(id);
    setComicState({ Comics });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "description":
        form.description = event.target.value;
        break;
      case "deadline":
        form.deadline = event.target.value;
        break;
      case "priority":
        form.priority = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const Comics = ComicState.Comics ? [...ComicState.Comics] : [];
    const form = { ...formState };
    const newComic = await addComic(form);
    Comics.push(newComic);
    setComicState({ Comics });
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
          {ComicState.Comics.map((Comic, index) => (
            <Comic
              title={Comic.title}
              description={Comic.description}
              deadline={Comic.deadline}
              done={Comic.done}
              priority={Comic.priority}
              key={Comic._id}
              markDone={() => doneHandler(index)}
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