import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';


const AddComicForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="title"
                    label="Comic Title"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="issueNumber"
                    label="Issue Number"
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="number"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    select
                    name="publisher"
                    label="Publisher"
                    defaultValue={""}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    <MenuItem key={"Marvel"} value={"Marvel"}> Marvel </MenuItem>
                    <MenuItem key={"DC"} value={"DC"}> DC </MenuItem>
                    <MenuItem key={"Image"} value={"Image"}> Image </MenuItem>
                    <MenuItem key={"Dark Horse"} value={"Dark Horse"}> Dark Horse </MenuItem>
                </TextField>
            </div>

            <div>
                <TextField
                    required
                    name="writer"
                    label="Writer"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="genre"
                    label="Genre"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="releaseYear"
                    label="Release Year"
                    type="number"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Comic
                </Button>
            </div>
        </Box>

    )
};

export default AddComicForm;
