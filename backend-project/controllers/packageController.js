import Package from '../models/Package.js';

export const createPackage = async (req, res) => {
  try {
    const { packageName, packageDescription, packagePrice } = req.body;

    if (!packageName || !packagePrice) {
      return res.status(400).json({ message: 'Package name and price are required' });
    }

    const pkg = await Package.create({
      packageName,
      packageDescription,
      packagePrice,
    });

    res.status(201).json({ message: 'Package created successfully', package: pkg });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPackages = async (req, res) => {
  try {
    const packages = await Package.findAll();
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPackageById = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findByPk(id);

    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { packageName, packageDescription, packagePrice } = req.body;

    const pkg = await Package.findByPk(id);
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    await pkg.update({
      packageName,
      packageDescription,
      packagePrice,
    });

    res.json({ message: 'Package updated successfully', package: pkg });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findByPk(id);

    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    await pkg.destroy();
    res.json({ message: 'Package deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
