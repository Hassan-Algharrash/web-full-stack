import express from 'express';
import Comic from './comicModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's comics
router.get('/', async (req, res) => {
    console.log(req.user);
    const comics = await Comic.find({ userId: `${req.user._id}`});
    res.status(200).json(comics);
});


// Get a user's comics
router.get('/user/:uid', async (req, res) => {
    const comics = await Comic.find({ userId: `${req.params.uid}`});
    res.status(200).json(comics);
});

// get a specific comic from its id
router.get('/:uid', asyncHandler(async (req, res) => {
    const comic = await Comic.findOne({_id: `${req.params.uid}`, userId: `${req.user._id}`});

    if (comic) {
        res.status(200).json(comic);
    } else {
        res.status(404).json({code: 404, msg: 'Comic not found'})
    }
}));


// create a comic
router.post('/', asyncHandler(async (req, res) => {
    const newcomic = req.body;
    newcomic.userId = req.user._id;
    const comic = await Comic(newcomic).save();
    res.status(201).json(comic);
}));


// Update comic
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await Comic.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'comic Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find comic' });
    }
});

// delete comic
router.delete('/:id', async (req, res) => {
    const result = await Comic.deleteOne({
        _id: req.params.id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find comic' });
    }
});

export default router;
