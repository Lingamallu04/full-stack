import { Box, Button, FormControl, FormLabel, InputLabel, Grid, MenuItem, Select, TextField, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid';
import React, { useEffect, useState } from 'react'
import { deleteUser, getUsers, updateUser, userCreate, searchAndFilterUsers, getCities } from './services/userRequest';
import { showSuccessToast, showErrorToast, showWarningToast } from './utils/toastNotification';
import { useConfirmation } from './hooks/useConfirmation';

const UserComponet = () => {
    const { openConfirmation } = useConfirmation();
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        city: "",
        age: null,
    });
    const [search, setSearch] = useState("")
    const [citySearch, setCitySearch] = useState("");
    const [rowData, setRowData] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingUserId, setEditingUserId] = useState("");
    const [cities, setCities] = useState<string[]>([]);

    const handleChange = (e: any) => {
        let { name, value } = e.target;

        setUserData((prev) => ({
            ...prev,
            [name]: value
        }))

    }

    const handleEdit = (row: any) => {
        setUserData({
            name: row.name,
            email: row.email,
            city: row.city,
            age: row.age
        })
        setIsEditing(true)
        setEditingUserId(row._id)
    }

    const handleDelete = async (id: string | number) => {
        const confirmed = await openConfirmation(
            "Delete User",
            "Do you want to delete this user?"
        );

        if (confirmed) {
            try {
                const res = await deleteUser(id);
                if (res.status === 200) {
                    showSuccessToast("User deleted successfully");
                    getUserData();
                } else {
                    showErrorToast("Failed to delete user");
                }
            } catch (err) {
                showErrorToast("Failed to delete user");
                console.log(err);
            }
        }
    }

    const columns = [
        { field: "_id", headerName: "ID", flex: 1 },
        { field: "name", headerName: "Name", flex: 1 },
        { field: "city", headerName: "City", flex: 1 },
        { field: "age", headerName: "Age", flex: 1 },
        { field: "email", headerName: "Email", flex: 1 },
        {
            field: "actions", headerName: "Actions", flex: 1, renderCell: (params: any) => {
                return (
                    <Box sx={{ display: "flex", gap: 2, justifyContent: "center", alignItems: "center", padding: "10px" }}>
                        <Button variant='contained' color='primary' size='small' onClick={() => handleEdit(params.row)}>Edit</Button>
                        <Button variant='contained' color='error' size='small' onClick={() => handleDelete(params.row._id)}>Delete</Button>
                    </Box>
                )
            }
        }
    ]

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        console.log(userData)
        let payload = {
            name: userData.name,
            email: userData.email,
            city: userData.city,
            age: Number(userData.age)
        }


        try {
            if (isEditing) {
                const res = await updateUser(editingUserId, payload);
                if (res.status === 200) {
                    setUserData({
                        name: "",
                        email: "",
                        city: "",
                        age: null
                    })
                    showSuccessToast("User updated successfully");
                    getUserData();
                }
            } else {
                const res = await userCreate(payload);
                if (res.status === 201) {
                    setUserData({
                        name: "",
                        email: "",
                        city: "",
                        age: null
                    })
                    showSuccessToast("User created successfully");
                    getUserData();
                }
            }

        }
        catch (err) {
            showErrorToast("Failed to create user")
            // console.log(err)
        }
    }

    const getUserData = async () => {
        try {
            const res = await getUsers();
            // console.log(res)
            if (res.status === 200) {
                setRowData(res.data)
                showSuccessToast("User data fetched successfully")
            }
            else {
                showErrorToast("Failed to fetch user data")
            }
        } catch (err) {
            showErrorToast("Failed to fetch user data")
            // console.log(err)
        } finally {
            // console.log("Fetch user data request completed")
        }
    }

    const handleSearchAndFilter = async () => {
        if (!search.trim() && !citySearch.trim()) {
            showWarningToast("Please enter search term or select a city");
            return;
        }
        try {
            const res = await searchAndFilterUsers(search, citySearch.toLowerCase());
            if (res.status === 200) {
                setRowData(res.data);
                showSuccessToast("Search and filter completed successfully");
            } else {
                showErrorToast("Failed to search and filter data");
            }
        } catch (err) {
            showErrorToast("Failed to search and filter data");
            console.log(err);
        }
    }

    const handleClearFilter = () => {
        setSearch("");
        setCitySearch("");
        getUserData();
        showSuccessToast("Filters cleared");
    }

    const fetchCities = async () => {
        try {
            const res = await getCities();
            if (res.status === 200) {
                setCities(res.data);
            } else {
                showErrorToast("Failed to fetch cities");
            }
        } catch (err) {
            showErrorToast("Failed to fetch cities");
            console.log(err);
        }
    }

    useEffect(() => {
        getUserData();
        fetchCities();
    }, []);

    return (
        <Box sx={{ padding: 4 }}>
            <Typography variant='h4' sx={{ fontWeight: "bold" }}>React + nestjs</Typography>
            <Box sx={{
                display: 'flex',
                flexDirection: "row",
                alignItems: "center",
                gap: 2,
                mb: 3,
                rowGap: 2,
                marginTop: "30px"
            }}>
                <TextField
                    name='search'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    label="Search here"
                    size="small"
                    sx={{
                        marginTop: "0px",
                        "& .MuiOutlinedInput-root": {
                            height: "35px",
                            padding: "0px"
                        },
                        "& .MuiOutlinedInput-input": {
                            padding: "8px 12px",
                            fontSize: "13px"
                        },
                        "& .MuiInputBase-input::placeholder": {
                            fontSize: "12px"
                        },
                        "& .MuiInputLabel-root": {
                            fontSize: "13px"
                        }
                    }}
                />
                <FormControl size="small">
                    {/* <InputLabel id="city-label">
                        Select City
                    </InputLabel> */}
                    <Select
                        value={citySearch}
                        onChange={(e) => {
                            setCitySearch(e.target.value)
                        }}
                        // labelId="city-label"
                        // label="Select City"
                        displayEmpty
                        MenuProps={{
                            disableAutoFocusItem: true,
                        }}
                        sx={{
                            height: "35px",
                            padding: "0px 10px",
                            fontSize: "13px",
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                minWidth: "120px"
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "13px"
                            }
                        }}
                    >
                        <MenuItem value="">
                            <em>Select City</em>
                        </MenuItem>
                        {cities.map((item, index) => {
                            return (
                                <MenuItem key={index} value={item} sx={{ fontSize: "13px" }}>
                                    {item}
                                </MenuItem>
                            )
                        })}
                    </Select>
                </FormControl>

                <Button
                    variant='contained'
                    size="small"
                    sx={{
                        padding: "6px 16px",
                        mt: 0,
                        fontSize: "12px",
                        height: "35px",
                        textTransform: "none"
                    }}
                    onClick={handleSearchAndFilter}
                >
                    Search & Filter
                </Button>
                <Button
                    variant='outlined'
                    size="small"
                    sx={{
                        padding: "6px 16px",
                        mt: 0,
                        fontSize: "12px",
                        height: "35px",
                        textTransform: "none"
                    }}
                    onClick={handleClearFilter}
                >
                    Clear Filter
                </Button>
            </Box>
            <Box sx={{ marginBottom: "30px" }}>
                <form onSubmit={handleSubmit}
                    style={{
                        marginTop: "20px",
                        marginBottom: "20px",
                        display: "flex",
                        justifyContent: "flex-start",
                        flexDirection: "column",
                        gap: "12px"
                    }}>
                    <TextField
                        type='text'
                        name='name'
                        value={userData.name}
                        onChange={(e) => handleChange(e)}
                        label="Enter Name"
                        size="small"
                        sx={{
                            width: "30%",
                            "& .MuiOutlinedInput-root": {
                                height: "35px",
                                padding: "0px"
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                fontSize: "13px"
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "13px"
                            }
                        }}
                    />
                    <TextField
                        type='email'
                        name='email'
                        value={userData.email}
                        onChange={(e) => handleChange(e)}
                        label="Enter Email"
                        size="small"
                        sx={{
                            width: "30%",
                            "& .MuiOutlinedInput-root": {
                                height: "35px",
                                padding: "0px"
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                fontSize: "13px"
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "13px"
                            }
                        }}
                    />
                    <TextField
                        type='text'
                        name='city'
                        value={userData.city}
                        onChange={(e) => handleChange(e)}
                        label="Enter City"
                        size="small"
                        sx={{
                            width: "30%",
                            "& .MuiOutlinedInput-root": {
                                height: "35px",
                                padding: "0px"
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                fontSize: "13px"
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "13px"
                            }
                        }}
                    />
                    <TextField
                        type='number'
                        name='age'
                        value={userData.age}
                        onChange={(e) => handleChange(e)}
                        label="Enter Age"
                        size="small"
                        sx={{
                            width: "30%",
                            "& .MuiOutlinedInput-root": {
                                height: "35px",
                                padding: "0px"
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "8px 12px",
                                fontSize: "13px"
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "13px"
                            }
                        }}
                    />

                    <Button
                        variant='contained'
                        size="small"
                        sx={{
                            padding: "6px 16px",
                            mt: 1,
                            display: 'flex',
                            width: "10%",
                            fontSize: "12px",
                            height: "35px",
                            textTransform: "none"
                        }}
                        type='submit'>
                        {isEditing ? "Update" : "Create"}
                    </Button>
                </form>
            </Box>
            <DataGrid
                columns={columns}
                rows={rowData}
                getRowId={(row: { _id: any }): any => row._id}

            />
        </Box>
    )
}

export default UserComponet

