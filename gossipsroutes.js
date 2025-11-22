import express from 'express';
import { influencers } from 'influencers.js';

const router = express.Router();

router.get('/top', (req, res) => {
  res.json(influencers.topYoutube);
});

router.get('/richest', (req, res) => {
  res.json(influencers.richest);
});

router.get('/top-ranked', (req, res) => {
  res.json(influencers.topRanked);
});

router.get('/failed', (req, res) => {
  res.json(influencers.failed);
});

router.get('/successful', (req, res) => {
  res.json(influencers.successful);
});

router.get('/most-followed', (req, res) => {
  res.json(influencers.mostFollowed);
});

router.get('/fashionable', (req, res) => {
  res.json(influencers.fashionable);
});

router.get('/highest-hate-meter', (req, res) => {
  res.json(influencers.highestHateMeter);
});

export default router;
